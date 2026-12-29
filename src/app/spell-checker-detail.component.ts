import { Component, input } from '@angular/core';
import { EngineeringOverview, Language, localize as l } from './models';
import { ProjectEngineeringComponent } from './project-engineering.component';

@Component({
  selector: 'portfolio-spell-checker-detail',
  imports: [ProjectEngineeringComponent],
  templateUrl: './spell-checker-detail.component.html',
  styleUrl: './spell-checker-detail.component.scss',
})
export class SpellCheckerDetailComponent {
  readonly overview = input.required<EngineeringOverview>();
  readonly language = input.required<Language>();

  protected readonly copy = {
    strategies: l('Correction Strategies', 'Estrategias de corrección'),
    examples: l('Illustrative examples', 'Ejemplos ilustrativos'),
    comparison: l('Data Structures Comparison', 'Comparación de estructuras de datos'),
    aspect: l('Aspect', 'Aspecto'),
    length: l('L is the number of characters in the lookup word.', 'L es la cantidad de caracteres de la palabra consultada.'),
  };

  // Vertical bars delimit the edited characters in each example.
  protected readonly strategies = [
    {
      name: l('Swap Corrector', 'Corrector por intercambio'),
      description: l('Swaps two adjacent characters.', 'Intercambia dos caracteres adyacentes.'),
      examples: [{ operation: l('Swap', 'Intercambio'), input: l('t|eh|', 'h|lo|a'), output: l('t|he|', 'h|ol|a') }],
    },
    {
      name: l('Levenshtein-based Corrector', 'Corrector basado en Levenshtein'),
      description: l('Inserts, deletes or substitutes one character.', 'Inserta, elimina o sustituye un carácter.'),
      examples: [
        { operation: l('Insertion', 'Inserción'), input: l('ct', 'csa'), output: l('c|a|t', 'c|a|sa') },
        { operation: l('Deletion', 'Eliminación'), input: l('ca|a|t', 'ca|a|sa'), output: l('cat', 'casa') },
        { operation: l('Substitution', 'Sustitución'), input: l('c|x|t', 'c|y|sa'), output: l('c|a|t', 'c|a|sa') },
      ],
    },
    {
      name: l('File Corrector', 'Corrector por archivo'),
      description: l('Uses a predefined mapping of corrections stored in a file.', 'Utiliza un mapeo de correcciones predefinidas almacenado en un archivo.'),
      examples: [{ operation: l('File mapping', 'Mapeo del archivo'), input: l('u', 'q'), output: l('you', 'que') }],
    },
  ];

  protected readonly dictionaryComparison = [
    {
      aspect: l('Exact lookup', 'Búsqueda exacta'),
      hashSet: l('Expected O(1) set lookup. Computing a fresh string hash takes O(L).', 'Búsqueda esperada O(1) en el conjunto. Calcular un hash nuevo para la palabra lleva O(L).'),
      trie: l('O(L) with constant-time child lookup.', 'O(L) si el acceso a cada nodo hijo es constante.'),
    },
    {
      aspect: l('Storage', 'Almacenamiento'),
      hashSet: l('Stores whole words plus hash table overhead.', 'Almacena palabras completas, más el espacio de la tabla hash.'),
      trie: l('Stores nodes and links for distinct prefixes.', 'Almacena nodos y enlaces para los prefijos distintos.'),
    },
    {
      aspect: l('Prefix reuse', 'Reutilización de prefijos'),
      hashSet: l('Each word is stored separately.', 'Cada palabra se almacena por separado.'),
      trie: l('Words with a common prefix share the same path.', 'Las palabras con un prefijo común comparten el mismo camino.'),
    },
  ];
}
