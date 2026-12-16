import { Project, localize as l } from './models';

export const thesis: Project = {
  id: 'hospital-workflow-optimization',
  shortTitle: l('Hospital Workflow Optimization', 'Optimización de flujos de trabajo hospitalarios'),
  title: l('Hospital Workflow Optimization: Laboratory Test Request Management', 'Optimización del flujo hospitalario: solicitudes de laboratorio'),
  originalTitle: 'Optimización de Flujos de Trabajo en Hospitales: Gestión de Solicitudes de Estudios de Laboratorio',
  category: l('Systems Engineering thesis', 'Trabajo final de Ingeniería en Sistemas'),
  summary: l(
    'Design and implementation of backend functionalities for a dedicated laboratory worklist within HSI, a large-scale healthcare information system. The project focused on optimizing the management of laboratory test requests, improving hospital workflows and addressing the operational needs of laboratory technicians.',
    'Diseño e implementación de funcionalidades backend para una lista de trabajo de laboratorio en HSI, un sistema de información sanitaria a gran escala. El proyecto se centró en optimizar la gestión de solicitudes de estudios de laboratorio, mejorar los flujos hospitalarios y responder a las necesidades operativas del personal técnico de laboratorio.',
  ),
  problem: l(
    'Laboratory technicians lacked a centralized workspace to efficiently visualize, prioritize, filter and manage laboratory test requests originating from emergency and inpatient care.',
    'El personal técnico de laboratorio necesitaba un espacio centralizado para visualizar, priorizar, filtrar y gestionar las solicitudes de estudios provenientes de guardia e internación.',
  ),
  thesisDetail: {
    institution: 'UNICEN · 2026',
    solution: l(
      'Development of a dedicated laboratory worklist integrated into the existing healthcare platform, enabling efficient order management, patient location tracking, dynamic filtering, status management and role-based operations.',
      'Desarrollo de una lista de trabajo de laboratorio integrada en la plataforma de salud existente, con gestión de solicitudes, seguimiento de la ubicación de pacientes, filtros dinámicos, gestión de estados y operaciones según el rol.',
    ),
    results: l(
      'The implementation introduced a dedicated workspace for laboratory technicians, improving the organization, accessibility and management of laboratory test requests within the existing hospital information system.',
      'La implementación incorporó un espacio de trabajo para el personal técnico de laboratorio y mejoró la organización, el acceso y la gestión de las solicitudes de estudios dentro del sistema de información hospitalaria existente.',
    ),
    workflow: {
      sources: [l('Emergency Care', 'Guardia'), l('Inpatient Care', 'Internación')],
      requests: l('Laboratory Test Requests', 'Solicitudes de estudios de laboratorio'),
      worklist: l('Laboratory Worklist', 'Lista de trabajo de laboratorio'),
      capabilities: [
        l('Dynamic filtering and sorting', 'Filtrado y ordenamiento dinámicos'),
        l('Patient location tracking', 'Seguimiento de la ubicación de pacientes'),
        l('Laboratory test grouping', 'Agrupación de estudios de laboratorio'),
        l('Order status management', 'Gestión de estados de solicitudes'),
        l('Role-based operations', 'Operaciones según el rol'),
      ],
    },
    engineering: {
      contributionsTitle: l('Technical Contributions', 'Contribuciones técnicas'),
      contributions: [
        { label: l('REST API development', 'Desarrollo de APIs REST'), icon: '‹›' },
        { label: l('SQL query optimization', 'Optimización de consultas SQL'), icon: '▤' },
        { label: l('Dynamic filtering & pagination', 'Filtrado dinámico y paginación'), icon: '≡' },
        { label: l('Order grouping & sorting', 'Agrupación y ordenamiento de solicitudes'), icon: '↕' },
        { label: l('Clinical state management', 'Gestión de estados clínicos'), icon: '↻' },
        { label: l('Role-based access control', 'Control de acceso por roles'), icon: '◇' },
        { label: l('Hexagonal architecture integration', 'Integración con arquitectura hexagonal'), icon: '⬡' },
        { label: l('Feature flags', 'Activación selectiva de funcionalidades'), icon: '⚑' },
        { label: l('Cross-module integration', 'Integración entre módulos'), icon: '⇄' },
      ],
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'SQL', 'REST APIs', 'JPA', 'Git', 'GitLab', 'Postman', 'Docker', 'Liquibase'],
    },
    presentation: {
      title: l('Engineering Thesis Defense', 'Defensa del trabajo final de Ingeniería en Sistemas'),
      files: {
        en: { pdf: 'assets/thesis/Thesis_Lara_Venere.pdf', cover: 'assets/thesis/Thesis_Lara_Venere.jpg' },
        es: { pdf: 'assets/thesis/Tesis_Lara_Venere.pdf', cover: 'assets/thesis/Tesis_Lara_Venere.jpg' },
      },
    },
  },
};

export const personalProjects: readonly Project[] = [
  {
    id: 'leukemia-treatment-tracker',
    title: l('Leukemia Treatment Tracker', 'Seguimiento del tratamiento de la leucemia'),
    category: l('Personal project', 'Proyecto personal'),
    summary: l('A project I developed with a family member to make the daily information around acute lymphoblastic leukemia treatment easier to organize and follow.', 'Proyecto que desarrollé junto con un familiar para facilitar la organización y el seguimiento diario de la información sobre el tratamiento de la leucemia linfoblástica aguda.'),
    problem: l('Treatment schedules, medications and daily observations are hard to follow when they are scattered.', 'Los horarios, los medicamentos y las observaciones diarias son difíciles de seguir cuando están dispersos.'),
    approach: l('Bring schedules, medication organization and daily notes together in a clear view for day-to-day reference.', 'Reunir horarios, registro de medicamentos y notas diarias en una vista clara para la consulta cotidiana.'),
    topics: [l('Daily tracking', 'Seguimiento diario'), l('Information organization', 'Organización de la información')],
  },
  {
    id: 'todos-con-rosana',
    title: l('Todos con Rosana', 'Todos con Rosana'),
    category: l('Personal project · Social impact', 'Proyecto personal · Impacto social'),
    summary: l('A public website for a family fundraising initiative, built to share information and make it easier for the community to help.', 'Sitio público para una iniciativa familiar de recaudación de fondos, creado para compartir información y facilitar el apoyo de la comunidad.'),
    approach: l('Designed and launched an accessible site on GitHub Pages with analytics integration.', 'Diseñé y publiqué un sitio accesible en GitHub Pages con integración de analítica.'),
    topics: ['GitHub Pages', l('Web analytics', 'Analítica web'), l('Accessibility', 'Accesibilidad')],
  },
];

export const academicProjects: readonly Project[] = [
  {
    id: 'amazon-review-sentiment-analysis',
    title: l('Amazon Review Sentiment Analysis: Neural Networks vs. DistilBERT', 'Análisis de sentimientos en reseñas de Amazon: redes neuronales frente a DistilBERT'),
    category: l('Academic project · Natural language processing', 'Proyecto académico · Procesamiento del lenguaje natural'),
    summary: l(
      'A comparative NLP study exploring neural networks implemented with TensorFlow/Keras and a pretrained DistilBERT reference model for binary sentiment classification of Amazon product reviews.',
      'Estudio comparativo de procesamiento del lenguaje natural que explora una red neuronal implementada con TensorFlow/Keras y un modelo DistilBERT preentrenado de referencia para clasificar reseñas de productos de Amazon en dos categorías de sentimiento.',
    ),
    sentimentStudy: {
      engineering: {
        contributionsTitle: l('Key Technical Contributions', 'Contribuciones técnicas principales'),
        contributions: [
          { label: l('Text preprocessing and tokenization', 'Preprocesamiento y tokenización de texto'), icon: '≡' },
          { label: l('Binary sentiment classification', 'Clasificación binaria de sentimientos'), icon: '⇄' },
          { label: l('Neural network implementation', 'Implementación de una red neuronal'), icon: '‹›' },
          { label: l('Model training and evaluation', 'Entrenamiento y evaluación del modelo'), icon: '↻' },
          { label: l('Performance analysis', 'Análisis de rendimiento'), icon: '↗' },
          { label: l('Transformer-based approach analysis', 'Análisis del enfoque basado en transformers'), icon: '◇' },
        ],
        stack: ['Python', 'TensorFlow', 'Keras', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Google Colab', l('NLP', 'PLN')],
      },
    },
  },
  {
    id: 'ecommerce-management-system',
    title: l('Full-Stack E-commerce System & Containerization', 'Sistema full stack de comercio electrónico y contenerización'),
    originalTitle: 'Desarrollo y Análisis de un Sistema de Gestión de Compras Online: Una Integración de Web y Sistemas Operativos',
    category: l('Full-stack development · Academic project', 'Desarrollo full stack · Proyecto académico'),
    summary: l(
      'Design and development of a full-stack e-commerce application using Java, Spring Boot and Angular, integrating REST APIs, database persistence, concurrent processing, authentication and containerized deployment across Docker, Podman and LXC.',
      'Diseño y desarrollo de una aplicación full stack de comercio electrónico con Java, Spring Boot y Angular. El proyecto integró APIs REST, persistencia de datos, procesamiento concurrente, autenticación y despliegues en contenedores con Docker, Podman y LXC.',
    ),
    ecommerceDetail: {
      engineering: {
        contributions: [
          { label: l('Shopping cart & purchase management', 'Gestión de carritos y compras'), icon: '▤' },
          { label: l('Product & stock management', 'Gestión de productos y stock'), icon: '▦' },
          { label: l('REST API development', 'Desarrollo de APIs REST'), icon: '‹›' },
          { label: l('Authentication & security', 'Autenticación y seguridad'), icon: '◇' },
          { label: l('Hexagonal architecture', 'Arquitectura hexagonal'), icon: '⬡' },
          { label: l('Concurrent processing', 'Procesamiento concurrente'), icon: '⇄' },
          { label: l('Containerized deployment', 'Despliegue en contenedores'), icon: '▣' },
          { label: l('Resource usage & performance analysis', 'Análisis de uso de recursos y rendimiento'), icon: '↗' },
        ],
        stack: ['Java', 'Spring Boot', 'Spring Security', 'Angular', 'TypeScript', 'PostgreSQL', 'JPA', 'REST APIs', 'Docker', 'Podman', 'LXC', l('Java Concurrency', 'Concurrencia en Java')],
      },
      demonstrations: [
        {
          title: l('Full-Stack Application Demo', 'Demostración de la aplicación full stack'),
          description: l('A walkthrough of the Angular frontend, Spring Boot backend and web application.', 'Recorrido por el frontend en Angular, el backend en Spring Boot y el funcionamiento de la aplicación web.'),
          url: 'https://drive.google.com/file/d/1HfZ3ahaM6NDPyXu0tpxnz2naUy0u5ZLS/view',
          thumbnail: {
            src: 'assets/projects/ecommerce-management-system/full-stack-demo.jpg',
            alt: l('Frame from the full-stack application demonstration', 'Fotograma de la demostración de la aplicación full stack'),
            width: 960, height: 540,
          },
        },
        {
          title: l('LXC Deployment Demo', 'Demostración del despliegue con LXC'),
          description: l('A walkthrough of starting and running the application in an LXC container environment.', 'Recorrido por el arranque y la ejecución de la aplicación en un entorno de contenedores LXC.'),
          url: 'https://drive.google.com/file/d/1neqk4YjjrCrkNaYvwDgYyCL9vOijFEq7/view',
          thumbnail: {
            src: 'assets/projects/ecommerce-management-system/lxc-deployment-demo.jpg',
            alt: l('Frame from the LXC deployment demonstration', 'Fotograma de la demostración del despliegue con LXC'),
            width: 960, height: 540,
          },
        },
      ],
      report: {
        view: 'https://drive.google.com/file/d/12ZI3LPpn_P1EZGyxSkUBv2u9vX0GfPrV/view',
        download: 'https://drive.google.com/uc?export=download&id=12ZI3LPpn_P1EZGyxSkUBv2u9vX0GfPrV',
      },
    },
  },
  {
    id: 'compiler-design',
    title: l('Compiler Design and Implementation', 'Diseño e implementación de un compilador'),
    originalTitle: 'Diseño de Compiladores I — Trabajo Práctico Especial',
    category: l('Computer science · Academic project', 'Ciencias de la computación · Proyecto académico'),
    summary: l('An academic compiler project covering programming language processing and concepts including lexical analysis, syntax analysis, formal grammars and parsing.', 'Proyecto académico de compiladores centrado en el procesamiento de lenguajes de programación, con conceptos de análisis léxico y sintáctico, gramáticas formales y parsing.'),
  },
  {
    id: 'spell-checker',
    title: l('Spell Checker', 'Corrector ortográfico'),
    originalTitle: 'Trabajo Final Taller de Programación Java — Spell Checker',
    category: l('Java development · Academic project', 'Desarrollo en Java · Proyecto académico'),
    summary: l('A Java spell-checking application built for an advanced university programming workshop, applying object-oriented design and algorithms to text processing.', 'Corrector ortográfico en Java desarrollado para un taller universitario avanzado, con diseño orientado a objetos y algoritmos aplicados al procesamiento de texto.'),
    topics: ['Java'],
  },
];

export const selectedWork: readonly Project[] = [
  { id: 'algorithm-design-backtracking', category: l('Selected academic work', 'Trabajo académico seleccionado'), title: l('Algorithm Design — Backtracking', 'Diseño de algoritmos — Backtracking'), summary: l('Applied backtracking techniques to solve computational problems.', 'Aplicación de técnicas de backtracking a problemas computacionales.') },
  { id: 'mips-processor', category: l('Selected academic work', 'Trabajo académico seleccionado'), title: l('MIPS Processor Development', 'Desarrollo de un procesador MIPS'), summary: l('Computer architecture lab focused on processor design and low-level computing.', 'Laboratorio de arquitectura de computadoras centrado en el diseño de procesadores y la computación de bajo nivel.') },
  { id: 'information-theory-signal-analysis', category: l('Selected academic work', 'Trabajo académico seleccionado'), title: l('Information Theory and Signal Analysis', 'Teoría de la información y análisis de señales'), summary: l('Analyzed signals from telescope luminosity sensors across Argentina using probability distributions, entropy, Huffman coding, average code length and coding efficiency.', 'Análisis de señales de sensores de luminosidad de telescopios en Argentina mediante distribuciones de probabilidad, entropía, codificación de Huffman, longitud media de código y eficiencia de codificación.') },
  { id: 'personal-chatbot', category: l('Selected academic work', 'Trabajo académico seleccionado'), title: l('AI-Powered Personal Chatbot', 'Chatbot personal con IA'), summary: l('An exploratory academic programming project about building a personal chatbot with AI.', 'Proyecto académico exploratorio de programación para crear un chatbot personal con IA.') },
];
