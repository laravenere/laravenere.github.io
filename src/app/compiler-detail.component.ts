import { Component, input } from '@angular/core';
import { EngineeringOverview, Language, localize as l } from './models';
import { ProjectEngineeringComponent } from './project-engineering.component';

@Component({
  selector: 'portfolio-compiler-detail',
  imports: [ProjectEngineeringComponent],
  templateUrl: './compiler-detail.component.html',
  styleUrl: './compiler-detail.component.scss',
})
export class CompilerDetailComponent {
  readonly overview = input.required<EngineeringOverview>();
  readonly language = input.required<Language>();

  protected readonly copy = {
    features: l('Supported Language Features', 'Características del lenguaje'),
    example: l('Illustrative Example: Syntax Tree', 'Ejemplo ilustrativo: árbol sintáctico'),
    source: l('Source expression', 'Expresión fuente'),
    tree: l('Syntax tree', 'Árbol sintáctico'),
    caption: l(
      'Multiplication takes precedence over addition.',
      'La multiplicación tiene precedencia sobre la suma.',
    ),
  };

  protected readonly features = [
    l('LONG, USHORT and DOUBLE', 'LONG, USHORT y DOUBLE'),
    l('Classes and interfaces', 'Clases e interfaces'),
    l('Inheritance through composition', 'Herencia por composición'),
    l('Methods', 'Métodos'),
    l('IF and FOR constructs', 'Estructuras IF y FOR'),
    l('Compound assignments', 'Asignaciones compuestas'),
  ];
}
