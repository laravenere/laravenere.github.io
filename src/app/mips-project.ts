import { Project, localize as l } from './models';

export const mipsProject: Project = {
  id: 'mips-processor',
  category: l('Selected academic work', 'Trabajo académico seleccionado'),
  title: l('MIPS Processor Design & Pipeline Architecture', 'Diseño de un procesador MIPS y arquitectura del pipeline'),
  summary: l(
    'A 2022 Computer Architecture lab project at UNICEN focused on implementing and simulating a five-stage MIPS processor in VHDL. The design moved branch resolution from Memory Access to Instruction Decode.',
    'Proyecto del laboratorio de Arquitectura de Computadoras de la UNICEN (2022) centrado en implementar y simular en VHDL un procesador MIPS de cinco etapas. El diseño trasladó la resolución de saltos de Acceso a memoria a Decodificación de instrucciones.',
  ),
  mipsDetail: {
    stepLayout: 'linear',
    stackTitle: l('Technologies & Concepts', 'Tecnologías y conceptos'),
    approachTitle: l('Processor Architecture', 'Arquitectura del procesador'),
    steps: [
      { label: l('Instruction Fetch (IF)', 'Búsqueda de instrucción (IF)'), description: l('Fetch the instruction at the Program Counter', 'Leer la instrucción indicada por el contador de programa') },
      { label: l('Instruction Decode (ID)', 'Decodificación de instrucción (ID)'), description: l('Decode the instruction, read registers and resolve branches', 'Decodificar la instrucción, leer registros y resolver saltos') },
      { label: l('Execute (EX)', 'Ejecución (EX)'), description: l('Run the ALU operation or compute a memory address', 'Ejecutar la operación de la ALU o calcular una dirección de memoria') },
      { label: l('Memory Access (MEM)', 'Acceso a memoria (MEM)'), description: l('Read or write data memory as needed', 'Leer o escribir la memoria de datos según la instrucción') },
      { label: l('Write Back (WB)', 'Escritura en registros (WB)'), description: l('Write the result to the destination register', 'Escribir el resultado en el registro de destino') },
    ],
    contributionsTitle: l('Key Technical Contributions', 'Contribuciones técnicas principales'),
    contributions: [
      { label: l('Processor implementation in VHDL', 'Implementación del procesador en VHDL'), icon: '‹›' },
      { label: l('Control unit design', 'Diseño de la unidad de control'), icon: '◇' },
      { label: l('ALU operation control', 'Control de operaciones de la ALU'), icon: '+' },
      { label: l('Signal propagation between pipeline stages', 'Gestión de señales entre etapas del pipeline'), icon: '⇄' },
      { label: l('Multiplexers and pipeline registers', 'Multiplexores y registros del pipeline'), icon: '▤' },
    ],
    stack: ['VHDL', 'MIPS', l('Digital Logic', 'Lógica digital'), l('Computer Architecture', 'Arquitectura de computadoras'), 'MARS'],
  },
};
