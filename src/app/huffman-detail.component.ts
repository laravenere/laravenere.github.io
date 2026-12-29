import { Component, computed, input } from '@angular/core';
import { EngineeringOverview, Language, localize as l } from './models';
import { ProjectEngineeringComponent } from './project-engineering.component';

@Component({
  selector: 'portfolio-huffman-detail',
  imports: [ProjectEngineeringComponent],
  templateUrl: './huffman-detail.component.html',
  styleUrl: './huffman-detail.component.scss',
})
export class HuffmanDetailComponent {
  readonly overview = input.required<EngineeringOverview>();
  readonly language = input.required<Language>();

  protected readonly copy = {
    encoding: l('Huffman Encoding', 'Codificación de Huffman'),
    implementation: l(
      'The Java implementation stores symbol probabilities in a HashMap and uses a PriorityQueue to merge the two least probable nodes at each step. A recursive traversal of the resulting binary tree assigns each symbol the bit sequence along its path from the root to a leaf.',
      'La implementación en Java guarda las probabilidades de los símbolos en un HashMap y usa una PriorityQueue para combinar los dos nodos menos probables en cada paso. Un recorrido recursivo del árbol binario resultante asigna a cada símbolo la secuencia de bits de su camino desde la raíz hasta una hoja.',
    ),
    examples: l('Code examples from the study', 'Ejemplos de códigos del trabajo'),
    results: l('Compression Results', 'Resultados de compresión'),
    original: l('Original file', 'Archivo original'),
    encoded: l('Encoded signal', 'Señal codificada'),
    overhead: l(
      'Encoded sizes count the Huffman bit sequences only. A complete file would also need to account for the codebook and file-format overhead.',
      'Los tamaños codificados corresponden solo a las secuencias de bits de Huffman. El tamaño de un archivo completo también tendría que contemplar la sobrecarga del diccionario de códigos y del formato de archivo.',
    ),
    efficiency: l('Coding Efficiency', 'Eficiencia de codificación'),
    signal: l('Signal', 'Señal'),
    entropy: l('Shannon entropy', 'Entropía de Shannon'),
    average: l('Average code length', 'Longitud media'),
    units: l('bits/symbol', 'bits/símbolo'),
    percentage: l('Efficiency', 'Eficiencia'),
    relation: l(
      'For Huffman coding, H ≤ L < H + 1, where H is Shannon entropy and L is average code length. Efficiency is η = H/L × 100%.',
      'Para la codificación de Huffman, H ≤ L < H + 1, donde H es la entropía de Shannon y L es la longitud media. La eficiencia se calcula como η = H/L × 100%.',
    ),
    statistics: l('Statistical Analysis', 'Análisis estadístico'),
    sampling: l(
      'Symbols were drawn from each signal’s cumulative probability distribution. The sample mean and standard deviation were estimated and compared with the analytical values obtained from the symbol probabilities.',
      'Se extrajeron símbolos a partir de la distribución de probabilidad acumulada de cada señal. Se estimaron la media y el desvío estándar por muestreo y se compararon con los valores analíticos obtenidos a partir de las probabilidades de los símbolos.',
    ),
  };

  protected readonly signals = [
    {
      label: l('Signal 1', 'Señal 1'),
      original: 55984,
      encoded: 9591,
      entropy: 9.585063625675994,
      average: 9.590999999999847,
      examples: [
        { symbol: '31800', code: '0011101101' },
        { symbol: '15380', code: '101011011' },
        { symbol: '18470', code: '11111110' },
      ],
    },
    {
      label: l('Signal 2', 'Señal 2'),
      original: 44160,
      encoded: 6703,
      entropy: 6.669716829526341,
      average: 6.702999999999994,
      examples: [
        { symbol: '1050', code: '1010011100' },
        { symbol: '1790', code: '010011' },
        { symbol: '590', code: '11100' },
      ],
    },
  ];
  protected readonly maxBits = Math.max(...this.signals.map(signal => signal.original));
  protected readonly formats = computed(() => {
    const locale = this.language() === 'es' ? 'es-AR' : 'en-US';
    return {
      bits: new Intl.NumberFormat(locale),
      perSymbol: new Intl.NumberFormat(locale, { minimumFractionDigits: 5, maximumFractionDigits: 5 }),
      efficiency: new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    };
  });
}
