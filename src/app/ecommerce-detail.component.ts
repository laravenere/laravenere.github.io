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
    background: l('Project Background', 'Origen del proyecto'),
    backgroundText: l(
      'I started this project as a personal initiative, building on a backend I had developed during a Java and Spring Boot bootcamp. I later expanded it as part of Web Development and Operating Systems at UNICEN (2024), adding a frontend and integrating the infrastructure needed to run the full-stack application in containers.',
      'El proyecto surgió como una iniciativa personal a partir de un backend que había desarrollado durante un bootcamp de Java y Spring Boot. Luego lo amplié en el contexto de Desarrollo Web y Sistemas Operativos en la UNICEN (2024), incorporando un frontend e integrando la infraestructura necesaria para ejecutar la aplicación full stack en contenedores.',
    ),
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
