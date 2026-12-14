import { Localized, localize as l, Skill, SkillGroup } from './models';

function skill(name: string | Localized, months: number, atLeast = false): Skill {
  return { name, months, atLeast };
}

export const skills: readonly SkillGroup[] = [
  {
    title: l('Core experience', 'Experiencia principal'),
    items: [
      skill(l('Backend development', 'Desarrollo backend'), 48),
      skill(l('Java (including functional programming)', 'Java (incluida programación funcional)'), 36),
      skill('SQL', 48),
      skill(l('AI-assisted software development lifecycle (SDLC)', 'Ciclo de desarrollo de software asistido por IA (SDLC)'), 30),
      skill('Git', 48),
      skill(l('Agile methodologies', 'Metodologías ágiles'), 48),
    ],
  },
  {
    title: l('Backend & software engineering', 'Backend e ingeniería de software'),
    items: [
      skill('Spring Boot', 36), skill('Maven', 36), skill(l('Hexagonal architecture', 'Arquitectura hexagonal'), 36),
      skill('.NET', 12), skill('REST APIs', 36, true),
      skill(l('Object-oriented programming', 'Programación orientada a objetos'), 36, true),
      skill(l('Software architecture', 'Arquitectura de software'), 24),
    ],
  },
  {
    title: l('Databases & data', 'Bases de datos y datos'),
    items: [
      skill('PostgreSQL', 48), skill('JPA', 36), skill('Liquibase', 36), skill('MySQL', 36),
      skill(l('Relational databases', 'Bases de datos relacionales'), 48, true),
      skill(l('Data processing', 'Procesamiento de datos'), 36, true),
      skill(l('Data integration', 'Integración de datos'), 12),
    ],
  },
  {
    title: l('Languages & frontend', 'Lenguajes y frontend'),
    items: [
      skill('C#', 12), skill('TypeScript', 12), skill('JavaScript', 12), skill('Razor Pages', 12),
      skill('Python', 12), skill('Angular', 12, true), skill('HTML', 12, true), skill('CSS', 12),
    ],
  },
  {
    title: l('Agile tools & practices', 'Herramientas y prácticas ágiles'),
    items: [skill('Scrum', 36), skill('Taiga', 36), skill('Jira', 36), skill('Confluence', 36), skill('Kanban', 12)],
  },
  {
    title: l('Cloud & development tools', 'Nube y herramientas de desarrollo'),
    items: [
      skill('Docker', 36), skill('Microsoft Azure', 12), skill('Azure Functions', 12), skill('Azure Logic Apps', 12),
      skill('Azure Data Factory', 12), skill('Azure Blob Storage', 12), skill('Podman', 12), skill('GitHub', 48), skill('GitLab', 48),
    ],
  },
  {
    title: l('Artificial intelligence', 'Inteligencia artificial'),
    items: [
      skill(l('AI-assisted Software Engineering', 'Ingeniería de software asistida por IA'), 30),
      skill(l('Prompt Engineering', 'Ingeniería de prompts'), 30),
      skill(l('AI-assisted Solution Design', 'Diseño de soluciones asistido por IA'), 30),
      skill(l('AI-generated Code Review & Validation', 'Revisión y validación de código generado por IA'), 30),
    ],
    academic: [
      l('Machine Learning', 'Aprendizaje automático'),
      l('Natural Language Processing (NLP)', 'Procesamiento del lenguaje natural (PLN)'),
    ],
  },
];
