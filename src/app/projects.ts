import { Project, localize as l } from './models';

export const thesis: Project = {
  id: 'hospital-workflow-optimization',
  shortTitle: l('Hospital Workflow Optimization', 'Optimización de flujos de trabajo hospitalarios'),
  title: l('Hospital Workflow Optimization: Laboratory Test Request Management', 'Optimización de Flujos de Trabajo en Hospitales: Gestión de Solicitudes de Estudios de Laboratorio'),
  originalTitle: 'Optimización de Flujos de Trabajo en Hospitales: Gestión de Solicitudes de Estudios de Laboratorio',
  category: l('Systems Engineering thesis', 'Trabajo final de Ingeniería en Sistemas'),
  summary: l('My final engineering thesis examines how the management of laboratory test requests can improve hospital workflows. It connects my academic training with my experience in healthcare software.', 'Mi trabajo final de ingeniería estudia cómo la gestión de solicitudes de estudios de laboratorio puede mejorar los procesos hospitalarios. Vincula mi formación académica con mi experiencia en software de salud.'),
  problem: l('How to improve hospital workflows around laboratory test requests.', 'Cómo mejorar los procesos hospitalarios vinculados con las solicitudes de estudios de laboratorio.'),
  approach: l('Applied workflow analysis and software engineering principles to the management of laboratory requests.', 'Apliqué principios de análisis de flujos de trabajo e ingeniería de software a la gestión de solicitudes de laboratorio.'),
  topics: [l('Healthcare information systems', 'Sistemas de información sanitaria'), l('Workflow analysis', 'Análisis de procesos'), l('Software engineering', 'Ingeniería de software')],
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
    title: l('Amazon Product Review Sentiment Analysis: Traditional Models vs. Advanced Transformers', 'Análisis de Sentimientos en Reseñas de Productos de Amazon: Comparación de Modelos Convencionales y Transformers Avanzados'),
    originalTitle: 'Análisis de Sentimientos en Reseñas de Productos de Amazon: Comparación de Modelos Convencionales y Transformers Avanzados',
    category: l('Artificial intelligence · Machine learning', 'Inteligencia artificial · Aprendizaje automático'),
    summary: l('An academic study comparing traditional machine learning and transformer-based approaches to sentiment classification in Amazon product reviews.', 'Estudio académico que compara enfoques convencionales de aprendizaje automático y enfoques basados en transformers para clasificar el sentimiento en reseñas de Amazon.'),
    approach: l('Compared approaches through experiments in Python notebooks.', 'Comparé enfoques mediante experimentos en cuadernos de Python.'),
    topics: ['Python', 'Jupyter', l('Natural language processing', 'Procesamiento del lenguaje natural'), 'Transformers'],
  },
  {
    id: 'ecommerce-management-system',
    title: l('E-commerce Management System: Web and Operating Systems Integration', 'Sistema de gestión de compras online: integración web y de sistemas operativos'),
    originalTitle: 'Desarrollo y Análisis de un Sistema de Gestión de Compras Online: Una Integración de Web y Sistemas Operativos',
    category: l('Full-stack development · Academic project', 'Desarrollo full stack · Proyecto académico'),
    summary: l('Development and analysis of an online shopping management system that brings together web development and operating systems concepts.', 'Desarrollo y análisis de un sistema de gestión de compras en línea que combina conceptos de desarrollo web y sistemas operativos.'),
    approach: l('Explored online shopping workflows and how the application components work together.', 'Exploré los flujos de compra y la interacción entre los componentes de la aplicación.'),
    topics: [l('Web development', 'Desarrollo web'), l('System integration', 'Integración de sistemas')],
  },
  {
    id: 'shopping-cart-backend',
    title: l('Shopping Cart Backend', 'Backend de carrito de compras'),
    category: l('Backend development · Bootcamp project', 'Desarrollo backend · Proyecto de bootcamp'),
    summary: l('My programming bootcamp final project focused on the business logic and backend structure of an e-commerce shopping cart.', 'Mi proyecto final del bootcamp de programación se centró en la lógica de negocio y la estructura backend de un carrito de comercio electrónico.'),
    topics: ['Java', 'Spring Boot'],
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
