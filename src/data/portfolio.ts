export interface LocalizedText {
  es: string;
  en: string;
}

export interface Book {
  title: string;
  description: LocalizedText;
  cover: string;
}

export interface ProjectAbout {
  /** Qué es el proyecto, en lenguaje sencillo (documentación no técnica). */
  summary: LocalizedText;
  /** Qué problema resuelve. */
  problem: LocalizedText;
  /** Para quién es / cómo se usa. */
  audience: LocalizedText;
  /** Cómo funciona, sin tecnicismos. */
  howItWorks: LocalizedText;
  /** Puntos clave, sin tecnicismos. */
  highlights: { es: string[]; en: string[] };
}

export const portfolio = {
  name: "Camas Saul",
  role: {
    es: "Desarrollador Backend",
    en: "Backend Developer",
  },
  bio: {
    es: "Desarrollador backend apasionado por crear APIs robustas, escalables y eficientes. Me enfoco en escribir código limpio y soluciones bien arquitecturadas.",
    en: "Backend developer passionate about building robust, scalable, and efficient APIs. I focus on writing clean code and well-architected solutions.",
  },
  email: "camas17st@outlook.com",
  github: "https://github.com/CamasSaul",
  cv: "/Saúl Torres Camas.pdf",
  skills: [
    {
      category: { es: "Lenguajes", en: "Languages" },
      items: [
        { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
        { name: "TypeScript / JavaScript", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
        { name: "Go", icon: "https://cdn.simpleicons.org/go/00ADD8" },
      ],
    },
    {
      category: { es: "Frameworks", en: "Frameworks" },
      items: [
        { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688" },
        { name: "Express", icon: "/icons/express.svg" },
        { name: "NestJS", icon: "https://cdn.simpleicons.org/nestjs/E0234E" },
      ],
    },
    {
      category: { es: "Bases de datos", en: "Databases" },
      items: [
        { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" }, 
        { name: "MySQL", icon: "/icons/mysql.svg" }, 
        { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
        { name: "Redis", icon: "https://cdn.simpleicons.org/redis/DC382D" },
      ],
    },
    {
      category: { es: "DevOps", en: "DevOps" },
      items: [
        { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
        { name: "Kubernetes", icon: "https://cdn.simpleicons.org/kubernetes/326CE5" },
        { name: "CI/CD", icon: "https://cdn.simpleicons.org/githubactions/2088FF" },
        { name: "AWS", icon: "/icons/aws.svg" },
      ],
    },
  ],
  // Vacío a propósito: la sección de libros solo se muestra si hay al menos uno.
  books: [] as Book[],
  projects: [
    {
      title: "Car Data Pipeline",
      slug: "car-data-pipeline",
      description: {
        es: "Pipeline de datos con scraping web, procesamiento con LLM y dashboard para analisis.",
        en: "Data pipeline with data scraping, LLM processing and a dashboard for analysis.",
      },
      tech: ["Python", "Redis", "PostgreSQL", "Docker", "Ollama"],
      cover: "/projects/data_pipeline.png",
      repo: "https://github.com/CamasSaul/CarDataPipeline",
      demo: "https://api-gateway-demo.com",
      about: {
        summary: {
          es: "Data Pipeline es un sistema que recopila información automáticamente de páginas web, la procesa con inteligencia artificial mediante modelos de lenguaje y la presenta en un panel visual para analizarla. Todo el proceso ocurre sin intervención manual, de principio a fin.",
          en: "Data Pipeline is a system that automatically collects information from websites, processes it with artificial intelligence using language models, and presents it in a visual dashboard for analysis. The whole process runs without manual intervention, end to end.",
        },
        problem: {
          es: "Recopilar datos de varias webs a mano es lento, propenso a errores y difícil de repetir. La información suele llegar sin estructura y en formatos distintos, lo que dificulta sacar conclusiones. Este proyecto automatiza la recopilación, ordena la información y la prepara para el análisis.",
          en: "Collecting data from multiple websites by hand is slow, error-prone and hard to repeat. Information often arrives unstructured and in different formats, which makes it hard to draw conclusions. This project automates collection, organizes the information and prepares it for analysis.",
        },
        audience: {
          es: "Es útil para cualquier persona o equipo que necesite vigilar información pública, comparar fuentes o generar informes recurrentes sin hacer trabajo manual. El panel permite revisar los resultados sin leer código; los detalles técnicos y la configuración están en el repositorio.",
          en: "It is useful for anyone who needs to monitor public information, compare sources or generate recurring reports without doing manual work. The dashboard lets you review results without reading code; technical details and configuration live in the repository.",
        },
        howItWorks: {
          es: "El proceso se organiza en tres etapas encadenadas. Primero se recopila información recorriendo páginas web y extrayendo su contenido; después un modelo de lenguaje ordena y enriquece ese contenido; finalmente los resultados se guardan de forma ordenada y se muestran en un panel de análisis.",
          en: "The process is organized into three chained stages. First, information is collected by crawling web pages and extracting their content; then a language model organizes and enriches that content; finally the results are stored in an orderly way and shown in an analysis dashboard.",
        },
        highlights: {
          es: [
            "Recopila información de páginas web automáticamente.",
            "Procesa el contenido con modelos de lenguaje (IA).",
            "Guarda los datos de forma ordenada para analizarlos.",
            "Presenta los resultados en un panel de análisis.",
          ],
          en: [
            "Automatically collects information from web pages.",
            "Processes content with language models (AI).",
            "Stores data in an orderly way for analysis.",
            "Presents results in an analysis dashboard.",
          ],
        },
      },
    },
    {
      title: "Job Scraper",
      cover: "/projects/task-manager.jpg",
      slug: "job-scraper",
      wip: true,
      description: {
        es: "Sistema de extracción de ofertas laborales de portales web populares para encontrar empleo en México.",
        en: "A job listing scraper for popular job portals to find employment opportunities in Mexico.",
      },
      tech: ["Node.js", "Docker", "MySQL"],
      repo: "https://github.com/CamasSaul",
    },
  ],
  singleTech: [
    {
      title: "Work Queues",
      slug: "work-queues",
      description: {
        es: "Utilidad de gestion de colas de trabajo para sistemas con workers.",
        en: "Lightweight utility to speed up frequent queries.",
      },
      tech: "Redis",
      repo: "https://github.com/CamasSaul/cache-consultas",
      about: {
        summary: {
          es: "Work Queues es una utilidad ligera para gestionar colas de trabajo en sistemas que usan workers (procesos que ejecutan tareas en segundo plano). Permite organizar las tareas pendientes y repartirlas de forma ordenada entre varios trabajadores.",
          en: "Work Queues is a lightweight utility for managing work queues in systems that use workers (background processes that run tasks). It organizes pending tasks and distributes them in an orderly way among several workers.",
        },
        problem: {
          es: "Cuando hay muchas tareas pendientes y varios procesos trabajando a la vez, es fácil perder trabajo, ejecutarlo dos veces o perder el orden. Una cola coordina qué tarea toca en cada momento y quién la procesa.",
          en: "When there are many pending tasks and several processes working at once, it is easy to lose work, run it twice or lose the order. A queue coordinates which task is next and who processes it.",
        },
        audience: {
          es: "Pensado para sistemas con trabajadores en segundo plano que necesitan repartir trabajo de forma sencilla y fiable sin complicar la arquitectura.",
          en: "Designed for systems with background workers that need to distribute work in a simple, reliable way without complicating the architecture.",
        },
        howItWorks: {
          es: "Las tareas se añaden a una cola en orden. Cada worker toma la siguiente tarea disponible, la procesa y la marca como completada, de forma que el trabajo avanza sin pisarse entre procesos.",
          en: "Tasks are added to a queue in order. Each worker takes the next available task, processes it and marks it as done, so work advances without processes stepping on each other.",
        },
        highlights: {
          es: [
            "Organiza tareas pendientes en una cola.",
            "Reparte trabajo entre varios workers.",
            "Controla el orden de ejecución.",
            "Es ligera y fácil de integrar.",
          ],
          en: [
            "Organizes pending tasks in a queue.",
            "Distributes work among several workers.",
            "Controls execution order.",
            "Lightweight and easy to integrate.",
          ],
        },
      },
    },
    {
      title: "API de autenticación",
      slug: "api-autenticacion-django",
      description: {
        es: "API REST con autenticación de usuarios construida con Django.",
        en: "REST API with user authentication built with Django.",
      },
      tech: "Django",
      repo: "https://github.com/CamasSaul/api-autenticacion-django",
      about: {
        summary: {
          es: "API de autenticación es un servicio backend construido con Django que permite registrar usuarios, iniciar y cerrar sesión y proteger los endpoints que requieren una cuenta. Centraliza la gestión de identidades para que otras aplicaciones no tengan que implementarla por su cuenta.",
          en: "Auth API is a backend service built with Django that lets users sign up, log in and out, and protects endpoints that require an account. It centralizes identity management so other applications don't have to implement it themselves.",
        },
        problem: {
          es: "Implementar autenticación desde cero en cada aplicación es repetitivo y propenso a errores: hay que almacenar contraseñas de forma segura, gestionar sesiones o tokens y controlar quién puede acceder a cada recurso. Esta API concentra esa responsabilidad en un único servicio reutilizable.",
          en: "Implementing authentication from scratch in every application is repetitive and error-prone: you have to store passwords securely, manage sessions or tokens and control who can access each resource. This API concentrates that responsibility in a single, reusable service.",
        },
        audience: {
          es: "Pensado para aplicaciones web o móviles que necesitan una base de autenticación fiable sin reinventarla, y para equipos que quieren separar la gestión de usuarios del resto de la lógica de negocio.",
          en: "Designed for web or mobile applications that need a reliable authentication foundation without reinventing it, and for teams that want to separate user management from the rest of the business logic.",
        },
        howItWorks: {
          es: "Los usuarios se registran y sus contraseñas se guardan cifradas con el sistema de hashing de Django. Al iniciar sesión, el servicio valida las credenciales y entrega una sesión o token; a partir de ahí, cada petición protegida comprueba ese token y los permisos del usuario antes de responder.",
          en: "Users sign up and their passwords are stored hashed using Django's hashing system. On login, the service validates the credentials and issues a session or token; from then on, each protected request checks that token and the user's permissions before responding.",
        },
        highlights: {
          es: [
            "Registro e inicio de sesión de usuarios.",
            "Contraseñas almacenadas de forma segura (hash).",
            "Endpoints protegidos por autenticación.",
            "Base reutilizable para otras aplicaciones.",
          ],
          en: [
            "User sign-up and login.",
            "Passwords stored securely (hashed).",
            "Endpoints protected by authentication.",
            "Reusable base for other applications.",
          ],
        },
      },
    },
  ],
};

export const techIcons: Record<string, string> = {
  "Node.js": "/icons/tech/nodejs.svg",
  Redis: "/icons/tech/redis.svg",
  Docker: "/icons/tech/docker.svg",
  Python: "/icons/tech/python.svg",
  FastAPI: "/icons/tech/fastapi.svg",
  Django: "/icons/tech/django.svg",
  PostgreSQL: "/icons/tech/postgresql.svg",
  Java: "/icons/tech/java.svg",
  "Spring Boot": "/icons/tech/springboot.svg",
  MongoDB: "/icons/tech/mongodb.svg",
  MySQL: "/icons/tech/mysql.svg",
  Ollama: "/icons/tech/ollama.svg",
};
