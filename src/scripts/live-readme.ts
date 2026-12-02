/**
 * Refresco del README en el navegador.
 *
 * El sitio se genera estático (GitHub Pages), así que el README que llega en el
 * HTML es una foto del último build. Este script pide el README actual a la API
 * de GitHub cada vez que se carga la página y reemplaza el contenido anterior.
 *
 * - Usa `Accept: application/vnd.github.html`, así GitHub devuelve el HTML ya
 *   renderizado (GFM, tablas, tareas, anclas...).
 * - Reescribe las URLs relativas (imágenes, enlaces, srcset...) contra `HEAD`
 *   del repo, igual que hace el render de build.
 * - Saneamiento básico en el cliente (defensa en profundidad): elimina scripts,
 *   iframes, estilos y manejadores `on*` antes de insertar el HTML.
 * - Si falla la red o el rate limit (60 req/h por IP), se mantiene el README del
 *   build; la página nunca se queda vacía.
 */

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

const MEDIA_TAGS = new Set(['img', 'source', 'track', 'video', 'audio', 'embed', 'iframe']);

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

function resolveUrl(url: string, base: string, rootBase: string): string {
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
		// `/x` -> raíz del repositorio, no raíz del dominio.
		if (u.startsWith('/') && rootBase) {
			return new URL(u.replace(/^\/+/, ''), rootBase).href;
		}
		return new URL(u, base).href;
	} catch {
		return u;
	}
}

function rewriteSrcset(srcset: string, base: string, rootBase: string): string {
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

/** Sanea y reescribe las URLs del HTML del README antes de insertarlo. */
function transformReadme(doc: Document, owner: string, repo: string, readmePath: string): void {
	const dir = readmePath.split('/').slice(0, -1).join('/');
	const dirPrefix = dir ? `${dir}/` : '';
	const rawRoot = `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/`;
	const blobRoot = `https://github.com/${owner}/${repo}/blob/HEAD/`;
	const rawBase = `${rawRoot}${dirPrefix}`;
	const blobBase = `${blobRoot}${dirPrefix}`;

	for (const el of Array.from(doc.querySelectorAll('*'))) {
		const tag = el.tagName.toLowerCase();

		if (DANGEROUS_TAGS.has(tag)) {
			el.remove();
			continue;
		}
		if (tag === 'input' && (el.getAttribute('type') || '').toLowerCase() !== 'checkbox') {
			el.remove();
			continue;
		}

		for (const attr of Array.from(el.attributes)) {
			if (/^on/i.test(attr.name)) el.removeAttribute(attr.name);
		}

		if (MEDIA_TAGS.has(tag)) {
			for (const name of ['src', 'poster', 'data']) {
				const value = el.getAttribute(name);
				if (value) el.setAttribute(name, resolveUrl(value, rawBase, rawRoot));
			}
			const srcset = el.getAttribute('srcset');
			if (srcset) el.setAttribute('srcset', rewriteSrcset(srcset, rawBase, rawRoot));
		}

		if (tag === 'a') {
			const href = el.getAttribute('href');
			if (href) el.setAttribute('href', resolveUrl(href, blobBase, blobRoot));
		}
	}
}

async function refreshReadme(container: HTMLElement): Promise<void> {
	const full = container.dataset.readmeRepo;
	if (!full) return;

	const [owner, repo] = full.split('/');
	if (!owner || !repo) return;

	const controller = new AbortController();
	const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

	try {
		// `?t=` evita que el navegador sirva la respuesta cacheada (60 s): así el
		// README se pide de verdad en cada carga. Si se agota el rate limit, la
		// petición falla y se conserva el README del build.
		const res = await fetch(
			`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme?t=${Date.now()}`,
			{
				// Solo `Accept` (cabecera segura para CORS): evita el preflight, que
				// GitHub rechazaría si enviáramos `Cache-Control`/`Pragma`.
				headers: { Accept: 'application/vnd.github.html' },
				signal: controller.signal,
			},
		);
		if (!res.ok) return;

		const html = await res.text();
		if (!html.trim()) return;

		const doc = new DOMParser().parseFromString(html, 'text/html');
		const root = doc.querySelector('#readme');
		const readmePath = root?.getAttribute('data-path') || 'README.md';

		transformReadme(doc, owner, repo, readmePath);

		// `outerHTML` del bloque `#readme` (serializa igual en todos los motores).
		const output = root ? root.outerHTML : doc.body.innerHTML;
		if (!output.trim()) return;

		container.innerHTML = output;
	} finally {
		window.clearTimeout(timer);
	}
}

export function initLiveReadme(): void {
	for (const container of Array.from(document.querySelectorAll<HTMLElement>('[data-readme-repo]'))) {
		refreshReadme(container).catch(() => {
			/* mantenemos el README del build */
		});
	}
}
