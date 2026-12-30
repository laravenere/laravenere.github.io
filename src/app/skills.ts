import { Localized, localize as l } from './models';

export interface Skill {
  name: string | Localized;
  months?: number;
  atLeast?: boolean;
}

interface SkillGroup {
  title: Localized;
  items: readonly Skill[];
  academic?: readonly Skill[];
}

function skill(name: string | Localized, months?: number, atLeast = false): Skill {
  return { name, months, atLeast };
}

export const skills: readonly SkillGroup[] = [
  {
    title: l('Backend & Software Engineering', 'Backend e ingeniería de software'),
    items: [
      skill('Java', 36), skill('Spring Boot', 36), skill('C# / .NET', 12),
      skill('REST APIs', 36, true), skill('JPA', 36),
      skill(l('Hexagonal Architecture', 'Arquitectura hexagonal'), 36),
    ],
  },
  {
    title: l('Databases & Data', 'Bases de datos y datos'),
    items: [
      skill('SQL', 48), skill('PostgreSQL', 48), skill('MySQL', 36), skill('SQL Server'),
      skill('Liquibase', 36), skill(l('Data Integration', 'Integración de datos'), 12),
    ],
  },
  {
    title: l('Cloud & DevOps', 'Nube y DevOps'),
    items: [
      skill('Microsoft Azure', 12), skill('Azure Functions', 12), skill('Azure Logic Apps', 12),
      skill('Azure Data Factory', 12), skill('Azure Blob Storage', 12), skill('Docker', 36), skill('Git', 48),
    ],
  },
  {
    title: l('Additional Technologies', 'Tecnologías adicionales'),
    items: [skill('Angular', 12, true), skill('TypeScript', 12), skill('Razor Pages', 12)],
    academic: [skill('Python', 12)],
  },
  {
    title: l('Artificial Intelligence', 'Inteligencia artificial'),
    items: [skill(l('AI-assisted software development', 'Desarrollo de software asistido por IA'), 30)],
    academic: [
      skill(l('Machine Learning', 'Aprendizaje automático')),
      skill(l('Natural Language Processing (NLP)', 'Procesamiento del lenguaje natural (PLN)')),
      skill('TensorFlow / Keras'),
    ],
  },
];
