import { Component, input } from '@angular/core';
import { EcommerceDetail, Language, Localized, localize as l } from './models';
import { ProjectEngineeringComponent } from './project-engineering.component';

@Component({
  selector: 'portfolio-ecommerce-detail',
  imports: [ProjectEngineeringComponent],
  templateUrl: './ecommerce-detail.component.html',
  styleUrl: './ecommerce-detail.component.scss',
})
export class EcommerceDetailComponent {
  readonly details = input.required<EcommerceDetail>();
  readonly summary = input.required<Localized>();
  readonly language = input.required<Language>();

  protected readonly copy = {
    context: l('Academic Context', 'Contexto académico'),
    course: l('Web Development & Operating Systems', 'Desarrollo web y sistemas operativos'),
    overview: l('Overview', 'Resumen'),
    architecture: l('Architecture Overview', 'Arquitectura general'),
    logical: l('Application layers', 'Capas de la aplicación'),
    runtime: l('Alternative container environments', 'Entornos alternativos de contenedores'),
    demonstrations: l('Project Demonstrations', 'Demostraciones del proyecto'),
    documentation: l('Project Documentation', 'Documentación del proyecto'),
    videoFormat: l('Video · Spanish', 'Video · Español'),
    reportTitle: l('Technical Report', 'Informe técnico'),
    reportFormat: l('PDF · Spanish', 'PDF · Español'),
    viewReport: l('View Technical Report', 'Ver informe técnico'),
    downloadReport: l('Download Report', 'Descargar informe'),
    source: l('View Source Code', 'Ver código fuente'),
  };

  protected readonly layers = [
    { label: l('Frontend', 'Frontend'), technology: 'Angular' },
    { label: l('Backend', 'Backend'), technology: 'Java + Spring Boot' },
    { label: l('Database', 'Base de datos'), technology: 'PostgreSQL' },
  ];
  protected readonly environments = ['Docker', 'Podman', 'LXC'];
}
