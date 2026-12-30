import { Experience, localize as l } from './models';

const heathosStack = ['C#', '.NET', 'Razor Pages', 'SQL', 'PostgreSQL', 'SQL Server', 'Microsoft Azure', 'Azure Functions', 'Azure Logic Apps', 'Azure Data Factory', 'Azure Blob Storage', 'GitHub'] as const;

export const experience: readonly Experience[] = [
  {
    company: 'Heathos',
    domain: l('Healthcare insurance technology', 'Tecnología para seguros de salud'),
    role: l('Software Engineer', 'Ingeniera de software'),
    dates: l('Apr 2026 — Present', 'Abr 2026 — Actualidad'),
    summary: l(
      'I design and build internal software for health insurance operations, working directly with business and data teams.',
      'Diseño y desarrollo software interno para operaciones de seguros de salud, en colaboración directa con equipos de negocio y de datos.',
    ),
    contributions: [
      l('Built commission tools for complex financial calculations and business-rule validation.', 'Desarrollé herramientas de comisiones para cálculos financieros complejos y validación de reglas de negocio.'),
      l('Automated the generation of structured CSV and PDF reports.', 'Automaticé la generación de informes estructurados en CSV y PDF.'),
      l('Integrated data sources and automated processing workflows using Azure services.', 'Integré fuentes de datos y automaticé flujos de procesamiento con servicios de Azure.'),
      l('Took solutions from stakeholder requirements and design through implementation and functional validation.', 'Llevé soluciones desde el relevamiento de requisitos y el diseño hasta la implementación y la validación funcional.'),
    ],
    technologies: [...heathosStack, 'Git'],
    initiatives: [
      {
        id: 'insurance-business-solutions-and-automation',
        title: l('Insurance Business Solutions & Automation', 'Soluciones de negocio y automatización para seguros'),
        description: l(
          'Internal engineering work for health insurance operations, covering commission automation, financial scenario analysis and prototype development.',
          'Trabajo de ingeniería para operaciones internas de seguros de salud, con foco en automatización de comisiones, análisis de escenarios financieros y desarrollo de prototipos.',
        ),
        engineering: {
          selectedContributions: [
            {
              title: l('Commission Management & Automation', 'Gestión y automatización de comisiones'),
              summary: l(
                'Developed percentage-based and fixed-amount calculations, validated results against business rules and automated structured CSV and PDF reporting.',
                'Desarrollé cálculos porcentuales y de montos fijos, validé los resultados según las reglas de negocio y automaticé la generación de informes estructurados en CSV y PDF.',
              ),
            },
            {
              title: l('Pricing & Financial Modeling', 'Precios y modelado financiero'),
              summary: l(
                'Contributed to financial calculations and pricing models used to assess scenarios.',
                'Contribuí a cálculos financieros y modelos de precios para evaluar escenarios.',
              ),
            },
            {
              title: l('Data Integration & Scenario Analysis', 'Integración de datos y análisis de escenarios'),
              summary: l(
                'Integrated data sources and automated processing with Azure. A prototype used data from multiple sources to compare commission scenarios under original and revised instructions.',
                'Integré fuentes de datos y automaticé su procesamiento con Azure. Un prototipo usó datos de múltiples fuentes para comparar escenarios de comisiones con instrucciones originales y modificadas.',
              ),
            },
          ],
          stack: [...heathosStack, 'Git'],
        },
      },
    ],
  },
  {
    company: 'Lamansys',
    domain: l('Historia de Salud Integrada (HSI)', 'Historia de Salud Integrada (HSI)'),
    role: l('Backend Software Developer', 'Desarrolladora de software backend'),
    dates: l('Jul 2023 — Apr 2026', 'Jul 2023 — Abr 2026'),
    summary: l(
      'I worked on the backend of Historia de Salud Integrada (HSI), a large-scale system that supports hospital management and clinical workflows.',
      'Trabajé en el backend de Historia de Salud Integrada (HSI), un sistema a gran escala que da soporte a la gestión hospitalaria y a los flujos clínicos.',
    ),
    contributions: [
      l('Designed and implemented REST APIs in Java and Spring Boot.', 'Diseñé e implementé APIs REST con Java y Spring Boot.'),
      l('Implemented complex rules for clinical workflows and hospital management.', 'Implementé reglas complejas para flujos clínicos y de gestión hospitalaria.'),
      l('Modeled relational data, wrote SQL queries and evolved database schemas.', 'Modelé datos relacionales, escribí consultas SQL y gestioné la evolución de los esquemas de base de datos.'),
      l('Integrated functional modules across the healthcare information system.', 'Integré módulos funcionales dentro del sistema de información sanitaria.'),
      l('Diagnosed technical and functional issues with multidisciplinary teams.', 'Analicé y resolví problemas técnicos y funcionales con equipos multidisciplinarios.'),
    ],
    technologies: ['Java', 'Spring Boot', 'Maven', 'SQL', 'PostgreSQL', 'JPA', 'Liquibase', 'MySQL', 'REST APIs', 'MapStruct', 'Angular', 'Docker', 'Podman', 'LXC', 'Git', 'GitLab'],
    initiatives: [
      {
        id: 'hospital-management-and-clinical-information-systems',
        title: l('Hospital Management & Clinical Information Systems', 'Gestión hospitalaria y sistemas de información clínica'),
        description: l(
          'HSI supports clinical care and hospital administration. My work focused on backend services, business rules, persistence and integration across clinical and hospital operations.',
          'HSI da soporte a la atención clínica y la administración hospitalaria. Mi trabajo se centró en servicios backend, reglas de negocio, persistencia e integración en flujos clínicos y operativos.',
        ),
        related: {
          id: 'hospital-workflow-optimization',
          title: l('Hospital Workflow Optimization', 'Optimización de flujos de trabajo hospitalarios'),
          description: l(
            'My engineering thesis focused on a laboratory worklist within HSI. It documents the problem, backend design and workflow in more detail.',
            'Mi tesis de Ingeniería se centró en una lista de trabajo de laboratorio dentro de HSI. Documenta con más detalle el problema, el diseño backend y el flujo de trabajo.',
          ),
        },
        engineering: {
          selectedContributions: [
            {
              title: l('Clinical Information & Diagnostics', 'Información clínica y diagnóstico'),
              summary: l(
                'Implemented backend rules for clinical workflows involving electronic health records, laboratory services and diagnostic studies.',
                'Implementé reglas backend para flujos clínicos que abarcaban historias clínicas electrónicas, servicios de laboratorio y estudios diagnósticos.',
              ),
            },
            {
              title: l('Scheduling & Hospital Operations', 'Turnos y operaciones hospitalarias'),
              summary: l(
                'Contributed backend logic for appointment scheduling and hospital administration workflows.',
                'Contribuí a la lógica backend de gestión de turnos y flujos de administración hospitalaria.',
              ),
            },
            {
              title: l('Backend Services & System Integration', 'Servicios backend e integración de sistemas'),
              summary: l(
                'Designed REST APIs with Java and Spring Boot, integrated functional modules, and evolved relational schemas using Liquibase.',
                'Diseñé APIs REST con Java y Spring Boot, integré módulos funcionales y gestioné la evolución de esquemas relacionales con Liquibase.',
              ),
            },
          ],
          stack: ['Java', 'Spring Boot', 'REST APIs', 'SQL', 'PostgreSQL', 'MySQL', 'JPA', 'Liquibase', 'MapStruct', 'Angular', 'Docker', 'Podman', 'LXC', 'Git', 'GitLab'],
        },
      },
    ],
  },
];
