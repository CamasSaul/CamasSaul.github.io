export interface LocalizedText {
  es: string;
  en: string;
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
  books: [
    {
      title: "Clean Code",
      description: {
        es: "Bases para escribir código legible, simple y mantenible.",
        en: "Foundations for writing readable, simple and maintainable code.",
      },
      cover: "/books/clean-code.jpg",
    },
    {
      title: "The Pragmatic Programmer",
      description: {
        es: "Hábitos y prácticas para desarrollar software con criterio.",
        en: "Habits and practices for developing software with sound judgment.",
      },
      cover: "/books/pragmatic-programmer.jpg",
    },
    {
      title: "Design Patterns",
      description: {
        es: "Patrones reutilizables para resolver problemas de diseño recurrentes.",
        en: "Reusable patterns for solving recurring design problems.",
      },
      cover: "/books/design-patterns.jpg",
    },
    {
      title: "Domain-Driven Design",
      description: {
        es: "Modelar el software alrededor del dominio del negocio.",
        en: "Modeling software around the business domain.",
      },
      cover: "/books/domain-driven-design.jpg",
    },
    {
      title: "Refactoring",
      description: {
        es: "Mejorar el diseño del código sin cambiar su comportamiento.",
        en: "Improving code design without changing its behavior.",
      },
      cover: "/books/refactoring.jpg",
    },
    {
      title: "Working Effectively with Legacy Code",
      description: {
        es: "Estrategias para entender, probar y modificar código heredado.",
        en: "Strategies for understanding, testing and changing legacy code.",
      },
      cover: "/books/legacy-code.jpg",
    },
    {
      title: "The Clean Coder",
      description: {
        es: "Disciplina, ética y profesionalismo en el desarrollo de software.",
        en: "Discipline, ethics and professionalism in software development.",
      },
      cover: "/books/clean-coder.jpg",
    },
    {
      title: "Microservices Patterns",
      description: {
        es: "Patrones para diseñar y operar arquitecturas de microservicios.",
        en: "Patterns for designing and operating microservice architectures.",
      },
      cover: "/books/microservices-patterns.jpg",
    },
  ],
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
      title: "Entorno reproducible",
      slug: "entorno-reproducible",
      description: {
        es: "Imagen lista para levantar el entorno de desarrollo.",
        en: "Ready-to-use image for spinning up the development environment.",
      },
      tech: "Docker",
      repo: "https://github.com/CamasSaul/entorno-reproducible",
      about: {
        summary: {
          es: "Entorno reproducible es una imagen lista para levantar el entorno de desarrollo. En lugar de instalar y configurar todo a mano en cada máquina, se obtiene un entorno completo e idéntico con un solo paso.",
          en: "Entorno reproducible is a ready-to-use image for spinning up the development environment. Instead of installing and configuring everything by hand on each machine, you get a complete, identical environment in a single step.",
        },
        problem: {
          es: "El clásico 'en mi máquina funciona': cada persona tiene versiones y configuraciones distintas, y montar el entorno desde cero cuesta tiempo y provoca fallos. Empaquetar el entorno elimina esas diferencias.",
          en: "The classic 'it works on my machine': everyone has different versions and configurations, and setting up the environment from scratch costs time and causes failures. Packaging the environment removes those differences.",
        },
        audience: {
          es: "Pensado para equipos que quieren que todo el mundo trabaje exactamente con el mismo entorno y para que cualquier persona nueva pueda empezar a trabajar rápidamente.",
          en: "Designed for teams that want everyone to work with exactly the same environment, and so anyone new can start working quickly.",
        },
        howItWorks: {
          es: "Todo lo necesario (lenguajes, dependencias y configuración) viene empaquetado dentro de una imagen. Se levanta tal cual, sin modificar nada del sistema anfitrión, y el entorno es igual en cualquier máquina.",
          en: "Everything needed (languages, dependencies and configuration) comes packaged inside an image. It is started as-is, without touching anything on the host system, and the environment is the same on any machine.",
        },
        highlights: {
          es: [
            "Entorno de desarrollo listo para usar.",
            "Resultado idéntico en cualquier máquina.",
            "No toca el sistema anfitrión.",
            "Acelera la incorporación de nuevos miembros.",
          ],
          en: [
            "Ready-to-use development environment.",
            "Identical result on any machine.",
            "Doesn't touch the host system.",
            "Speeds up onboarding of new members.",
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
  PostgreSQL: "/icons/tech/postgresql.svg",
  Java: "/icons/tech/java.svg",
  "Spring Boot": "/icons/tech/springboot.svg",
  MongoDB: "/icons/tech/mongodb.svg",
};
