import { Component, input } from '@angular/core';
import { EngineeringOverview, Language, localize as l } from './models';
import { ProjectEngineeringComponent } from './project-engineering.component';

@Component({
  selector: 'portfolio-mips-detail',
  imports: [ProjectEngineeringComponent],
  templateUrl: './mips-detail.component.html',
  styleUrl: './mips-detail.component.scss',
})
export class MipsDetailComponent {
  readonly overview = input.required<EngineeringOverview>();
  readonly language = input.required<Language>();

  protected readonly copy = {
    branches: l('Early Branch Resolution', 'Resolución temprana de saltos'),
    purpose: l('Reduces the number of incorrectly fetched instructions when a branch is taken.', 'Reduce la cantidad de instrucciones leídas por el camino equivocado cuando se toma un salto.'),
    original: l('Original resolution stage', 'Etapa de resolución original'),
    early: l('Early resolution stage', 'Etapa de resolución temprana'),
    taken: l('When the branch is taken', 'Cuando se toma el salto'),
    verification: l('Verification & Testing', 'Verificación y pruebas'),
    tests: l(
      'The VHDL processor was run in simulation to inspect signals across pipeline stages. MARS was used as an instruction-level reference to cross-check the results.',
      'El procesador en VHDL se ejecutó en simulación para analizar las señales entre las etapas del pipeline. Se utilizó MARS como referencia a nivel de instrucciones para contrastar los resultados.',
    ),
  };

  protected readonly compareRegisters = l('Compare the source registers during instruction decode (ID).', 'Comparar los registros fuente durante la decodificación (ID).');

  protected readonly takenActions = [
    l('Update the Program Counter (PC) with the branch target address.', 'Actualizar el contador de programa (PC) con la dirección de destino del salto.'),
    l('Flush the sequential instruction already fetched by replacing it with a NOP.', 'Descartar la instrucción secuencial ya leída y reemplazarla por un NOP.'),
  ];
}
