import { experience } from './experience';
import { localize as l, Project } from './models';
import { academicProjects, personalProjects, selectedWork, thesis } from './projects';

export const projectFilters = [
  { id: 'all', label: l('All', 'Todos') },
  { id: 'professional', label: l('Professional', 'Profesionales') },
  { id: 'personal', label: l('Personal', 'Personales') },
  { id: 'academic', label: l('Academic', 'Académicos') },
] as const;

export type ProjectFilter = typeof projectFilters[number]['id'];

interface ProjectEntry {
  project: Project;
  filter: Exclude<ProjectFilter, 'all'>;
  feature?: boolean;
  secondary?: boolean;
}

const professionalProjects = experience.flatMap(role => (role.initiatives ?? []).map(
  ({ description, ...initiative }): Project => ({
    ...initiative,
    category: l(`Professional case study · ${role.company}`, `Caso de estudio profesional · ${role.company}`),
    summary: description,
  }),
));

export const projectCatalog: readonly ProjectEntry[] = [
  { project: thesis, filter: 'academic', feature: true },
  ...professionalProjects.map(project => ({ project, filter: 'professional' as const })),
  ...personalProjects.map(project => ({ project, filter: 'personal' as const })),
  ...academicProjects.map(project => ({ project, filter: 'academic' as const })),
  ...selectedWork.map(project => ({ project, filter: 'academic' as const, secondary: true })),
];
