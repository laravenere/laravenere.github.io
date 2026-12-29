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
    id: 'personal-chatbot',
    category: l('Selected academic work', 'Trabajo académico seleccionado'),
    title: l('Context-Aware AI Chatbot', 'Chatbot de IA con gestión de contexto'),
    summary: l(
      'An individual project at UNICEN (2022) that used Rasa to recognize intents and entities, retain context during a Telegram conversation, and respond based on user identity, expressed mood and scheduling availability.',
      'Proyecto individual de la UNICEN (2022) que utilizó Rasa para reconocer intenciones y entidades, mantener el contexto durante una conversación en Telegram y responder según la identidad del usuario, el estado de ánimo expresado y la disponibilidad horaria.',
    ),
    chatbotDetail: {
      stepLayout: 'linear',
      approachTitle: l('System Architecture', 'Arquitectura del sistema'),
      returnLabel: l('Send response back to Telegram', 'Enviar la respuesta de vuelta a Telegram'),
      steps: [
        { label: l('Telegram', 'Telegram'), description: l('Receives messages through a webhook', 'Recibe mensajes mediante un webhook') },
        { label: l('Rasa NLU', 'Rasa NLU'), description: l('Recognizes intents and extracts entities', 'Reconoce intenciones y extrae entidades') },
        { label: l('Dialogue Management', 'Gestión del diálogo'), description: l('Stories, Rules, Slots & Trackers maintain context and guide the next action', 'Stories, Rules, Slots y Trackers mantienen el contexto y guían la siguiente acción') },
        { label: l('Python Custom Actions', 'Acciones personalizadas en Python'), description: l('Integrate with Prolog and JSON files', 'Se integran con Prolog y archivos JSON') },
      ],
      contributionsTitle: l('Core Features', 'Funciones principales'),
      contributions: [
        { label: l('Intent recognition', 'Reconocimiento de intenciones'), icon: '◇' },
        { label: l('Entity extraction', 'Extracción de entidades'), icon: '≡' },
        { label: l('Context retention across turns', 'Persistencia del contexto entre turnos'), icon: '↻' },
        { label: l('Personalized responses', 'Personalización de respuestas'), icon: '▤' },
        { label: l('User identification', 'Identificación del usuario'), icon: '◎' },
        { label: l('Schedule availability checks', 'Validación de disponibilidad horaria'), icon: '✓' },
      ],
      stack: ['Python', 'Rasa', 'Prolog', l('NLP', 'PLN'), 'JSON', 'YAML', 'Telegram Bot API', 'ngrok'],
    },
  },
  {
    id: 'compiler-design',
    title: l('Compiler Design and Implementation', 'Diseño e implementación de un compilador'),
    originalTitle: 'Diseño de Compiladores I — Trabajo Práctico Especial',
    category: l('Computer science · Academic project', 'Ciencias de la computación · Proyecto académico'),
    summary: l(
      'A team project at UNICEN (2023) that implemented a compiler in Java with a Yacc grammar. It processed source code through lexical, syntactic and semantic analysis, built an intermediate representation and generated 32-bit x86 assembly with runtime checks for division by zero and arithmetic overflow.',
      'Proyecto grupal de la UNICEN (2023) en el que implementamos un compilador en Java con una gramática Yacc. Procesaba el código fuente mediante análisis léxico, sintáctico y semántico, construía una representación intermedia y generaba ensamblador x86 de 32 bits con comprobaciones en tiempo de ejecución para la división por cero y el desbordamiento aritmético.',
    ),
    compilerDetail: {
      approachTitle: l('Compiler Architecture', 'Arquitectura del compilador'),
      steps: [
        { label: l('Source Code', 'Código fuente'), description: l('Input program', 'Programa de entrada') },
        { label: l('Lexical Analysis', 'Análisis léxico'), description: l('Token recognition', 'Reconocimiento de tokens') },
        { label: l('Syntax Analysis', 'Análisis sintáctico'), description: l('Parsing with a Yacc grammar', 'Análisis con una gramática Yacc') },
        { label: l('Semantic Analysis', 'Análisis semántico'), description: l('Scope and type checks', 'Verificación de ámbitos y tipos') },
        { label: l('Intermediate Representation', 'Representación intermedia'), description: l('Tree-based intermediate representation for code generation', 'Representación intermedia en forma de árbol para generar código') },
        { label: l('Assembly Code Generation', 'Generación de código ensamblador'), description: l('32-bit x86 assembly and runtime checks', 'Ensamblador x86 de 32 bits y comprobaciones en ejecución') },
      ],
      contributionsTitle: l('Key Technical Contributions', 'Contribuciones técnicas principales'),
      contributions: [
        { label: l('Finite automata and transition matrices', 'Autómatas finitos y matrices de transición'), icon: '⇄' },
        { label: l('Token recognition', 'Reconocimiento de tokens'), icon: '‹›' },
        { label: l('Formal grammars and parser conflict resolution', 'Gramáticas formales y resolución de conflictos del analizador sintáctico'), icon: '≡' },
        { label: l('Symbol table and scope management', 'Tabla de símbolos y gestión de ámbitos'), icon: '▤' },
        { label: l('Type checking and implicit conversions', 'Validación de tipos y conversiones implícitas'), icon: '◇' },
      ],
      stack: ['Java', 'Yacc', l('32-bit x86 assembly', 'Ensamblador x86 de 32 bits')],
    },
  },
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
];

export const selectedWork: readonly Project[] = [
  {
    id: 'spell-checker',
    title: l('Spell Checker: Text Processing & Correction Algorithms', 'Corrector ortográfico: procesamiento de texto y algoritmos de corrección'),
    originalTitle: 'Trabajo Final Taller de Programación Java — Spell Checker',
    category: l('Java development · Academic project', 'Desarrollo en Java · Proyecto académico'),
    summary: l(
      'A Java spell checker developed at UNICEN in 2024. The project explores three correction strategies and two dictionary implementations while preserving punctuation and capitalization in the corrected text.',
      'Corrector ortográfico en Java desarrollado en la UNICEN en 2024. El proyecto explora tres estrategias de corrección y dos implementaciones del diccionario, y conserva la puntuación y las mayúsculas y minúsculas en el texto corregido.',
    ),
    spellCheckerDetail: {
      approachTitle: l('Text Processing Pipeline', 'Flujo de procesamiento de texto'),
      steps: [
        { label: l('Text Input', 'Entrada de texto'), description: l('Read characters with Java Reader', 'Lectura de caracteres con Java Reader') },
        { label: l('Tokenization', 'Tokenización'), description: l('Identify words and punctuation', 'Identificación de palabras y puntuación') },
        { label: l('Dictionary Lookup', 'Búsqueda en el diccionario'), description: l('Case-insensitive lookup', 'Búsqueda sin distinguir mayúsculas y minúsculas') },
        { label: l('Correction Strategy', 'Estrategia de corrección'), description: l('Apply the selected corrector only to unknown words', 'Aplicar el corrector seleccionado solo a palabras desconocidas') },
        { label: l('Corrected Output', 'Texto corregido'), description: l('Preserve punctuation and capitalization', 'Conservación de la puntuación y la capitalización') },
      ],
      contributionsTitle: l('Key Technical Contributions', 'Contribuciones técnicas principales'),
      contributions: [
        { label: l('Object-oriented programming', 'Programación orientada a objetos'), icon: '◇' },
        { label: l('Tokenization with Java Reader', 'Tokenización con Java Reader'), icon: '≡' },
        { label: l('Text processing with Java Streams', 'Procesamiento de texto con Java Streams'), icon: '⇄' },
        { label: l('Case-insensitive dictionary lookup', 'Búsquedas sin distinguir mayúsculas y minúsculas'), icon: 'Aa' },
        { label: l('Punctuation and capitalization preservation', 'Preservación de la puntuación y la capitalización'), icon: '¶' },
        { label: l('Logic reuse through inheritance', 'Reutilización de lógica mediante herencia'), icon: '↳' },
        { label: l('Automated unit tests', 'Pruebas unitarias automatizadas'), icon: '✓' },
      ],
      stack: ['Java', 'Java Collections', 'Java Streams', l('OOP', 'POO'), l('Unit Testing', 'Pruebas unitarias')],
    },
  },
  {
    id: 'algorithm-design-backtracking',
    category: l('Selected academic work', 'Trabajo académico seleccionado'),
    title: l('Resource Allocation: Backtracking & Heuristic Optimization', 'Asignación de recursos: backtracking y optimización heurística'),
    summary: l(
      'A team project at UNICEN (2021) comparing exhaustive search, pruning and sorting-based heuristics for allocating limited library resources.',
      'Proyecto grupal de la UNICEN (2021) que compara búsqueda exhaustiva, poda y heurísticas de ordenamiento para asignar recursos limitados de una biblioteca.',
    ),
    allocationStudy: {
      pruning: { exhaustive: 537, pruned: 37, passed: 3 },
      heuristic: { pruned: 18067, heuristic: 8, passed: 3, students: 5, threshold: 40 },
    },
  },
  {
    id: 'information-theory-signal-analysis',
    category: l('Selected academic work', 'Trabajo académico seleccionado'),
    title: l('Information Theory & Huffman Data Compression', 'Teoría de la información y compresión de datos con Huffman'),
    summary: l(
      'A team project at UNICEN (2023) that analyzed two luminosity sensor signals. We implemented Huffman coding in Java and compared code lengths and efficiency against the signals’ probability distributions and Shannon entropy.',
      'Proyecto grupal de la UNICEN (2023) en el que analizamos dos señales de sensores de luminosidad. Implementamos Huffman en Java y analizamos las longitudes de los códigos y su eficiencia a partir de las distribuciones de probabilidad y la entropía de Shannon.',
    ),
    huffmanDetail: {
      approachTitle: l('Data Processing Pipeline', 'Flujo de procesamiento de datos'),
      stepLayout: 'linear',
      steps: [
        { label: l('Signal Data', 'Datos de las señales'), description: l('Read observed symbols', 'Leer los símbolos observados') },
        { label: l('Probability Distribution', 'Distribución de probabilidad'), description: l('Convert symbol counts to probabilities', 'Convertir frecuencias en probabilidades') },
        { label: l('Huffman Tree Construction', 'Construcción del árbol de Huffman'), description: l('Merge the least probable nodes first', 'Combinar primero los nodos menos probables') },
        { label: l('Variable-Length Encoding', 'Codificación de longitud variable'), description: l('Assign bit strings from paths in the tree', 'Asignar secuencias de bits a partir de rutas del árbol') },
        { label: l('Efficiency Analysis', 'Análisis de eficiencia'), description: l('Compare entropy and average code length', 'Comparar la entropía y la longitud media') },
      ],
      stackTitle: l('Technologies & Concepts', 'Tecnologías y conceptos'),
      stack: ['Java', l('Huffman Coding', 'Codificación de Huffman'), l('Binary Trees', 'Árboles binarios'), l('Priority Queues', 'Colas de prioridad'), l('Shannon Entropy', 'Entropía de Shannon'), l('Statistical Sampling', 'Muestreo estadístico')],
    },
  },
  {
    id: 'mips-processor',
    category: l('Selected academic work', 'Trabajo académico seleccionado'),
    title: l('MIPS Processor Design & Pipeline Architecture', 'Diseño de un procesador MIPS y arquitectura del pipeline'),
    summary: l(
      'A 2022 Computer Architecture lab project at UNICEN focused on implementing and simulating a five-stage MIPS processor in VHDL. The design moved branch resolution from Memory Access to Instruction Decode.',
      'Proyecto del laboratorio de Arquitectura de Computadoras de la UNICEN (2022) centrado en implementar y simular en VHDL un procesador MIPS de cinco etapas. El diseño trasladó la resolución de saltos de Acceso a memoria a Decodificación de instrucciones.',
    ),
    mipsDetail: {
      stepLayout: 'linear',
      stackTitle: l('Technologies & Concepts', 'Tecnologías y conceptos'),
      approachTitle: l('Processor Architecture', 'Arquitectura del procesador'),
      steps: [
        { label: l('Instruction Fetch (IF)', 'Búsqueda de instrucción (IF)'), description: l('Fetch the instruction at the Program Counter', 'Leer la instrucción indicada por el contador de programa') },
        { label: l('Instruction Decode (ID)', 'Decodificación de instrucción (ID)'), description: l('Decode the instruction, read registers and resolve branches', 'Decodificar la instrucción, leer registros y resolver saltos') },
        { label: l('Execute (EX)', 'Ejecución (EX)'), description: l('Run the ALU operation or compute a memory address', 'Ejecutar la operación de la ALU o calcular una dirección de memoria') },
        { label: l('Memory Access (MEM)', 'Acceso a memoria (MEM)'), description: l('Read or write data memory as needed', 'Leer o escribir la memoria de datos según la instrucción') },
        { label: l('Write Back (WB)', 'Escritura en registros (WB)'), description: l('Write the result to the destination register', 'Escribir el resultado en el registro de destino') },
      ],
      contributionsTitle: l('Key Technical Contributions', 'Contribuciones técnicas principales'),
      contributions: [
        { label: l('Processor implementation in VHDL', 'Implementación del procesador en VHDL'), icon: '‹›' },
        { label: l('Control unit design', 'Diseño de la unidad de control'), icon: '◇' },
        { label: l('ALU operation control', 'Control de operaciones de la ALU'), icon: '+' },
        { label: l('Signal propagation between pipeline stages', 'Gestión de señales entre etapas del pipeline'), icon: '⇄' },
        { label: l('Multiplexers and pipeline registers', 'Multiplexores y registros del pipeline'), icon: '▤' },
      ],
      stack: ['VHDL', 'MIPS', l('Digital Logic', 'Lógica digital'), l('Computer Architecture', 'Arquitectura de computadoras'), 'MARS'],
    },
  },
];
