import { rehype } from 'rehype';
import { visit, SKIP } from 'unist-util-visit';
import type { Element, Root } from 'hast';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';

/**
 * Carga el README propio de un repositorio y lo renderiza como hace GitHub.
 *
 * Estrategia:
 *  1. Si `repoUrl` apunta a un repo de GitHub, se usa la API oficial
 *     `GET /repos/{owner}/{repo}/readme` con `Accept: application/vnd.github.html`
 *     -> HTML ya renderizado y saneado por GitHub (GFM, tablas, tareas, etc.).
 *  2. Se reescriben las URLs relativas de imágenes (incl. gifs), `srcset`,
 *     `poster`, vídeo/audio y enlaces a URLs absolutas contra la rama real
 *     (`raw.githubusercontent.com` para media, `github.com/.../blob/...` para
 *     enlaces), respetando la subcarpeta donde viva el README.
 *  3. Los esquemas de URL inseguros (`javascript:`, `data:text/html`, ...) se bloquean.
 *  4. Fallback: si no hay repo de GitHub, no hay README o falla la red, se
 *     renderiza `fallbackMarkdown` con el renderer de Astro (remark-gfm + raw).
 *     El build nunca se rompe.
 */

const GITHUB_HOSTS = new Set(['github.com', 'www.github.com']);
const SAFE_SCHEMES = new Set([
  'http',
  'https',
  'mailto',
  'tel',
  'sms',
  'xmpp',
  'irc',
  'ircs',
  'ftp',
  'data',
]);
const SAFE_DATA_IMAGE = /^data:image\/(?:png|gif|jpe?g|webp|svg\+xml|avif);/i;
const SCHEME_RE = /^([a-zA-Z][a-zA-Z\d+.-]*):/;
const FETCH_TIMEOUT_MS = 15000;

export interface RenderReadmeOptions {
  /** Token de GitHub (p. ej. `import.meta.env.GITHUB_TOKEN`). Sube el rate limit. */
  token?: string;
}

interface GithubRepo {
  owner: string;
  repo: string;
}

interface GithubReadme {
  html: string;
  owner: string;
  repo: string;
  branch: string;
  readmePath: string;
}

export function parseGithubRepo(repoUrl: string): GithubRepo | null {
  try {
    const u = new URL(repoUrl.trim());
    if (!GITHUB_HOSTS.has(u.hostname.toLowerCase())) return null;
    const parts = u.pathname.split('/').filter(Boolean);
    if (parts.length < 2) return null;
    return { owner: parts[0], repo: parts[1].replace(/\.git$/i, '') };
  } catch {
    return null;
  }
}

/**
 * Reescribe una URL a absoluta, bloqueando esquemas inseguros.
 *  - URLs relativas se resuelven contra `base`.
 *  - Caminos que empiezan por `/` (raíz, no protocol-relative) se resuelven
 *    contra `rootBase` = raíz del repo (como hace GitHub), no contra el host.
 */
export function resolveUrl(url: string, base: string, rootBase?: string): string {
  const u = (url || '').trim();
  if (!u) return u;
  if (u.startsWith('#')) return u; // ancla interna

  if (u.startsWith('//')) return `https:${u}`; // protocol-relative

  const schemeMatch = u.match(SCHEME_RE);
  if (schemeMatch) {
    const scheme = schemeMatch[1].toLowerCase();
    if (!SAFE_SCHEMES.has(scheme)) return ''; // javascript:, vbscript:, file:, ...
    if (scheme === 'data' && !SAFE_DATA_IMAGE.test(u)) return ''; // solo imágenes data:
    return u;
  }

  try {
    // `/x` -> raíz del repositorio (rootBase), no raíz del dominio.
    if (u.startsWith('/') && rootBase) {
      return new URL(u.replace(/^\/+/, ''), rootBase).href;
    }
    return new URL(u, base).href;
  } catch {
    return u;
  }
}

function rewriteSrcset(srcset: string, base: string, rootBase?: string): string {
  return srcset
    .split(',')
    .map((part) => {
      const trimmed = part.trim();
      if (!trimmed) return '';
      const [url, ...rest] = trimmed.split(/\s+/);
      return [resolveUrl(url, base, rootBase), ...rest].join(' ');
    })
    .filter(Boolean)
    .join(', ');
}

const MEDIA_TAGS = new Set(['img', 'source', 'track', 'video', 'audio', 'embed', 'iframe']);

export interface UrlRewriteOptions {
  rawBase: string;
  blobBase: string;
  rawRoot: string;
  blobRoot: string;
}

function rehypeResolveUrls(options: UrlRewriteOptions) {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element) => {
      const props = node.properties;
      if (!props) return;
      const tag = node.tagName;

      if (MEDIA_TAGS.has(tag)) {
        if (typeof props.src === 'string') props.src = resolveUrl(props.src, options.rawBase, options.rawRoot);
        if (typeof props.poster === 'string') props.poster = resolveUrl(props.poster, options.rawBase, options.rawRoot);
        if (typeof props.data === 'string') props.data = resolveUrl(props.data, options.rawBase, options.rawRoot);
        const srcSet = props.srcSet;
        if (typeof srcSet === 'string') props.srcSet = rewriteSrcset(srcSet, options.rawBase, options.rawRoot);
        else if (Array.isArray(srcSet)) props.srcSet = rewriteSrcset(srcSet.join(', '), options.rawBase, options.rawRoot);
      }

      if (tag === 'a' && typeof props.href === 'string') {
        props.href = resolveUrl(props.href, options.blobBase, options.blobRoot);
      }
    });
  };
}

const DANGEROUS_TAGS = new Set([
  'script',
  'style',
  'iframe',
  'object',
  'embed',
  'applet',
  'noscript',
  'template',
  'link',
  'meta',
  'base',
  'form',
]);

/** Elimina elementos peligrosos y manejadores `on*` (defensa en profundidad). */
function rehypeStripDangerous() {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element, index, parent) => {
      const props = node.properties;
      const isDisallowedInput =
        node.tagName === 'input' && String(props?.type ?? '').toLowerCase() !== 'checkbox';
      if (DANGEROUS_TAGS.has(node.tagName) || isDisallowedInput) {
        if (parent && typeof index === 'number') {
          parent.children.splice(index, 1);
          return [SKIP, index];
        }
      }
      if (props) {
        for (const key of Object.keys(props)) {
          if (/^on/i.test(key)) delete props[key];
        }
      }
    });
  };
}

export async function rewriteHtmlUrls(html: string, opts: UrlRewriteOptions): Promise<string> {
  const file = await rehype()
    .data('settings', { fragment: true })
    .use(rehypeStripDangerous)
    .use(rehypeResolveUrls, opts)
    .process(html);
  return String(file);
}

async function githubFetch(url: string, token: string | undefined, accept: string): Promise<Response> {
  const headers: Record<string, string> = {
    Accept: accept,
    'User-Agent': 'astro-portfolio-readme',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  return fetch(url, { headers, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
}

async function fetchGithubReadme(gh: GithubRepo, token: string | undefined): Promise<GithubReadme | null> {
  const apiUrl = `https://api.github.com/repos/${gh.owner}/${gh.repo}/readme`;
  const res = await githubFetch(apiUrl, token, 'application/vnd.github.html');
  if (!res.ok) return null;
  const html = await res.text();
  if (!html.trim()) return null;

  // Rama por defecto real del repo (para construir URLs absolutas de media/enlaces).
  let branch = 'HEAD';
  try {
    const infoRes = await githubFetch(`https://api.github.com/repos/${gh.owner}/${gh.repo}`, token, 'application/vnd.github+json');
    if (infoRes.ok) {
      const info = (await infoRes.json()) as { default_branch?: string };
      if (info.default_branch) branch = info.default_branch;
    }
  } catch {
    /* mantenemos 'HEAD' */
  }

  // GitHub marca la ruta del README: `<div id="readme" ... data-path="...">`.
  const pathMatch = html.match(/data-path="([^"]+)"/);
  const readmePath = pathMatch?.[1] ?? 'README.md';

  return { html, owner: gh.owner, repo: gh.repo, branch, readmePath };
}

let markdownProcessor: Awaited<ReturnType<typeof createMarkdownProcessor>> | null = null;
async function getMarkdownProcessor() {
  if (!markdownProcessor) {
    // `smartypants: false` para igualar a GitHub (no reescribe comillas/guiones).
    markdownProcessor = await createMarkdownProcessor({ gfm: true, smartypants: false, syntaxHighlight: false });
  }
  return markdownProcessor;
}

function schemeSafe(url: string): boolean {
  const m = (url || '').trim().match(SCHEME_RE);
  if (!m) return true; // relativa, ancla, protocol-relative...
  const scheme = m[1].toLowerCase();
  if (!SAFE_SCHEMES.has(scheme)) return false;
  if (scheme === 'data' && !SAFE_DATA_IMAGE.test(url)) return false;
  return true;
}

/** Anula URLs con esquemas inseguros (sin reescribir). */
function rehypeSafeSchemes() {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element) => {
      const props = node.properties;
      if (!props) return;
      for (const key of ['href', 'src', 'poster', 'data', 'action', 'formaction', 'xlink:href', 'xlinkHref']) {
        const val = props[key];
        if (typeof val === 'string' && !schemeSafe(val)) props[key] = '';
      }
    });
  };
}

export async function sanitizeHtml(html: string): Promise<string> {
  const file = await rehype()
    .data('settings', { fragment: true })
    .use(rehypeStripDangerous)
    .use(rehypeSafeSchemes)
    .process(html);
  return String(file);
}

async function renderFallbackMarkdown(markdown: string): Promise<string> {
  try {
    const processor = await getMarkdownProcessor();
    const { code } = await processor.render(markdown, {});
    return sanitizeHtml(code);
  } catch {
    // Último recurso: texto plano escapado, nunca rompemos el build.
    const escaped = markdown
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return `<pre>${escaped}</pre>`;
  }
}

/**
 * Renderiza el README del repo como hace GitHub. `fallbackMarkdown` se usa si no
 * se puede obtener/renderizar el README del repositorio.
 */
export async function renderReadmeForRepo(
  repoUrl: string,
  fallbackMarkdown: string,
  opts: RenderReadmeOptions = {},
): Promise<string> {
  const gh = parseGithubRepo(repoUrl);

  if (gh) {
    try {
      const readme = await fetchGithubReadme(gh, opts.token);
      if (readme) {
        const dir = readme.readmePath.split('/').slice(0, -1).join('/');
        const dirPrefix = dir ? `${dir}/` : '';
        const rawRoot = `https://raw.githubusercontent.com/${readme.owner}/${readme.repo}/${readme.branch}/`;
        const blobRoot = `https://github.com/${readme.owner}/${readme.repo}/blob/${readme.branch}/`;
        const rawBase = `${rawRoot}${dirPrefix}`;
        const blobBase = `${blobRoot}${dirPrefix}`;
        const rewritten = await rewriteHtmlUrls(readme.html, { rawBase, blobBase, rawRoot, blobRoot });
        if (rewritten.trim()) return rewritten;
      }
    } catch {
      /* caemos al fallback */
    }
  }

  return renderFallbackMarkdown(fallbackMarkdown);
}
