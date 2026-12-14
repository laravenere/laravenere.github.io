import { Experience, localize as l } from './models';

export const experience: readonly Experience[] = [
  {
    company: 'Heathos',
    domain: l('Healthcare insurance technology', 'Tecnología para seguros de salud'),
    role: l('Software Engineer', 'Ingeniera de software'),
    dates: l('Apr 2026 — Present', 'Abr 2026 — Actualidad'),
    summary: l(
      'I design and develop software solutions for the health insurance industry, translating complex business requirements into applications, automated workflows and data-driven tools. My role spans requirements analysis, solution design, implementation and validation, leveraging cloud services and AI-assisted software development.',
      'Diseño y desarrollo soluciones de software para el sector de seguros de salud. Convierto requisitos de negocio complejos en aplicaciones, flujos de trabajo automatizados y herramientas basadas en datos. Mi rol abarca el análisis de requisitos, el diseño de soluciones, la implementación y la validación, con servicios en la nube y desarrollo de software asistido por IA.',
    ),
    contributions: [
      l('Design and develop end-to-end software solutions based on complex business requirements.', 'Diseño y desarrollo soluciones de software de punta a punta a partir de requisitos de negocio complejos.'),
      l('Implement financial calculations, business rules and data validation for insurance operations.', 'Implemento cálculos financieros, reglas de negocio y validaciones de datos para operaciones de seguros.'),
      l('Automate manual processes and integrate data pipelines using Azure cloud services.', 'Automatizo procesos manuales e integro flujos de datos con servicios de Azure.'),
      l('Collaborate directly with stakeholders, product owners and data engineers to define requirements and technical solutions.', 'Colaboro directamente con referentes del negocio, responsables de producto e ingenieros de datos para definir requisitos y soluciones técnicas.'),
      l('Leverage AI-assisted development, prompt engineering and code validation throughout the software development lifecycle.', 'Aplico desarrollo asistido por IA, ingeniería de prompts y validación de código a lo largo del ciclo de desarrollo de software.'),
      l('Drive technical decisions, implementation and functional validation of business applications.', 'Lidero las decisiones técnicas, la implementación y la validación funcional de aplicaciones de negocio.'),
    ],
    technologies: ['C#', '.NET', 'Razor Pages', 'SQL', 'PostgreSQL', 'SQL Server', 'Microsoft Azure', 'Azure Functions', 'Azure Logic Apps', 'Azure Data Factory', 'Azure Blob Storage', 'GitHub', l('AI-assisted Development', 'Desarrollo asistido por IA')],
    initiatives: [
      {
        id: 'insurance-business-solutions-and-automation',
        title: l('Insurance Business Solutions & Automation', 'Soluciones de negocio y automatización para seguros'),
        description: l(
          'Development of internal software solutions for the health insurance industry, focused on complex financial calculations, business process automation, data validation, report generation and data integration. Solutions designed around stakeholder requirements, leveraging cloud services and AI-assisted development.',
          'Desarrollo de soluciones de software internas para el sector de seguros de salud, con foco en cálculos financieros complejos, automatización de procesos de negocio, validación de datos, generación de informes e integración de datos. Las soluciones se diseñan a partir de los requisitos de los equipos de negocio, con servicios en la nube y desarrollo asistido por IA.',
        ),
      },
    ],
  },
  {
    company: 'Lamansys',
    domain: l('Historia de Salud Integrada (HSI)', 'Historia de Salud Integrada (HSI)'),
    role: l('Backend Software Developer', 'Desarrolladora de software backend'),
    dates: l('Jul 2023 — Apr 2026', 'Jul 2023 — Abr 2026'),
    summary: l(
      'Developed and maintained the backend of a large-scale healthcare information system supporting hospital management and clinical workflows. Focused on Java and Spring Boot development, REST APIs, complex business logic, relational databases and enterprise system integration.',
      'Desarrollé y mantuve el backend de un sistema de información sanitaria a gran escala para la gestión hospitalaria y los flujos de trabajo clínicos. Me enfoqué en desarrollo con Java y Spring Boot, APIs REST, lógica de negocio compleja, bases de datos relacionales e integración de sistemas empresariales.',
    ),
    contributions: [
      l('Design, develop and maintain REST APIs using Java and Spring Boot.', 'Diseñé, desarrollé y mantuve APIs REST con Java y Spring Boot.'),
      l('Implement complex business logic for clinical and hospital management workflows.', 'Implementé lógica de negocio compleja para los flujos clínicos y de gestión hospitalaria.'),
      l('Design relational data models, develop SQL queries and manage database schema evolution.', 'Diseñé modelos de datos relacionales, desarrollé consultas SQL y gestioné la evolución de los esquemas de bases de datos.'),
      l('Develop backend services and integrate functional modules within a large-scale enterprise architecture.', 'Desarrollé servicios backend e integré módulos funcionales en una arquitectura empresarial a gran escala.'),
      l('Analyze and resolve technical and functional issues across the healthcare platform.', 'Analicé y resolví problemas técnicos y funcionales en la plataforma de salud.'),
      l('Collaborate with multidisciplinary teams throughout the software development lifecycle.', 'Colaboré con equipos multidisciplinarios a lo largo del ciclo de desarrollo de software.'),
    ],
    technologies: ['Java', 'Spring Boot', 'Maven', 'SQL', 'PostgreSQL', 'JPA', 'Liquibase', 'MySQL', 'REST APIs', 'MapStruct', 'Angular', 'Docker', 'Podman', 'LXC', 'Git', 'GitLab'],
    initiatives: [
      {
        id: 'hospital-management-and-clinical-information-systems',
        title: l('Hospital Management & Clinical Information Systems', 'Gestión hospitalaria y sistemas de información clínica'),
        description: l(
          'Backend development and evolution of a large-scale hospital management system, contributing to multiple functional modules, including electronic health records, laboratory services, medical imaging, diagnostic studies, hospital administration and back-office operations.',
          'Desarrollo y evolución del backend de un sistema de gestión hospitalaria a gran escala, con contribuciones a módulos de historia clínica electrónica, servicios de laboratorio, diagnóstico por imágenes, estudios diagnósticos, administración hospitalaria y operaciones internas.',
        ),
      },
    ],
  },
];
