import { Component, input } from '@angular/core';
import { EngineeringOverview, Language, localize } from './models';

@Component({
  selector: 'portfolio-project-engineering',
  templateUrl: './project-engineering.component.html',
  styleUrl: './project-engineering.component.scss',
})
export class ProjectEngineeringComponent {
  readonly overview = input.required<EngineeringOverview>();
  readonly language = input.required<Language>();

  protected readonly approach = localize('Engineering Approach', 'Enfoque de ingeniería');
  protected readonly contributions = localize('Key Contributions', 'Contribuciones principales');
  protected readonly selectedContributions = localize('Selected Engineering Contributions', 'Contribuciones de ingeniería destacadas');
  protected readonly stack = localize('Technology Stack', 'Tecnologías utilizadas');
}
