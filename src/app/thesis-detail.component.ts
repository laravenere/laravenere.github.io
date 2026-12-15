import { Component, input } from '@angular/core';
import { Language, localize as l, Project, ThesisDetail } from './models';
import { ProjectEngineeringComponent } from './project-engineering.component';
import { ResourceLinksComponent } from './resource-links.component';

@Component({
  selector: 'portfolio-thesis-detail',
  imports: [ProjectEngineeringComponent, ResourceLinksComponent],
  templateUrl: './thesis-detail.component.html',
  styleUrl: './thesis-detail.component.scss',
})
export class ThesisDetailComponent {
  readonly project = input.required<Project>();
  readonly details = input.required<ThesisDetail>();
  readonly language = input.required<Language>();

  protected readonly copy = {
    overview: l('Overview', 'Resumen'),
    problem: l('Problem', 'Problema'),
    solution: l('Solution', 'Solución'),
    workflow: l('Workflow Overview', 'Flujo de trabajo'),
    results: l('Results', 'Resultados'),
    gallery: l('Implementation Gallery', 'Galería de implementación'),
    documentation: l('Project Documentation', 'Documentación del proyecto'),
    presentation: l('Project Presentation', 'Presentación del proyecto'),
    presentationFormat: l('15 slides · English · PDF', '15 diapositivas · Español · PDF'),
    view: l('View Presentation', 'Ver presentación'),
    download: l('Download PDF', 'Descargar PDF'),
    cover: l('Cover of the English thesis presentation', 'Portada de la presentación de tesis en español'),
  };
}
