import { Component, computed, input } from '@angular/core';
import { AllocationStudy, Language, localize as l } from './models';

@Component({
  selector: 'portfolio-allocation-detail',
  templateUrl: './allocation-detail.component.html',
  styleUrl: './allocation-detail.component.scss',
})
export class AllocationDetailComponent {
  readonly study = input.required<AllocationStudy>();
  readonly language = input.required<Language>();

  protected readonly copy = {
    problem: l('Problem Definition', 'Definición del problema'),
    objective: l(
      'Allocate a limited number of book copies to maximize how many students reach the minimum passing score.',
      'Asignar una cantidad limitada de ejemplares para maximizar el número de estudiantes que alcanzan el puntaje mínimo de aprobación.',
    ),
    strategies: l('Algorithmic Strategies', 'Estrategias algorítmicas'),
    withoutPruning: l('Backtracking without pruning', 'Backtracking sin poda'),
    withPruning: l('Backtracking with pruning', 'Backtracking con poda'),
    heuristic: l('Sorting-based heuristic', 'Heurística basada en ordenamiento'),
    results: l('Experimental Results', 'Resultados experimentales'),
    heuristicComparison: l('Heuristic Comparison', 'Comparación con la heurística'),
    states: l('States generated', 'Estados generados'),
    passed: l('Students who passed', 'Estudiantes que aprobaron'),
    passingScore: l('Minimum passing score', 'Puntaje mínimo de aprobación'),
    reduction: l('fewer states with pruning', 'menos estados con poda'),
    tradeoff: l('Solution Quality vs. Computational Cost', 'Calidad de la solución y costo computacional'),
    interpretation: l(
      'The heuristic generated fewer states and reached the same passing count in the five-student case. It does not guarantee an optimal allocation. In another case from the report, with four students and a passing score of 50, pruned backtracking found an allocation with three passing students and the heuristic found one with two.',
      'La heurística generó menos estados y alcanzó la misma cantidad de aprobados en el caso de cinco estudiantes. No garantiza una asignación óptima. En otro caso del informe, con cuatro estudiantes y un mínimo de 50 puntos, el backtracking con poda encontró una asignación con tres aprobados y la heurística, una con dos.',
    ),
  };

  protected readonly strategies = [
    { title: this.copy.withoutPruning, text: l('Explores possible assignments to find the best passing count.', 'Explora las asignaciones posibles para encontrar la mayor cantidad de aprobados.') },
    { title: this.copy.withPruning, text: l('Once a student reaches the minimum score, the search skips branches that would assign more books to that student.', 'Cuando un estudiante alcanza el puntaje mínimo, la búsqueda omite las ramas que le asignarían más ejemplares.') },
    { title: this.copy.heuristic, text: l('Uses Merge Sort to order books by score, ascending or descending, then assigns available copies sequentially.', 'Ordena los libros por puntaje con Merge Sort, de forma ascendente o descendente, y luego asigna los ejemplares disponibles de forma secuencial.') },
  ];

  protected readonly topics = [
    l('Backtracking', 'Backtracking'),
    l('Recursion', 'Recursión'),
    l('Pruning', 'Poda'),
    l('Heuristics', 'Heurísticas'),
    l('Merge Sort', 'Merge Sort'),
    l('Computational Complexity', 'Complejidad computacional'),
  ];

  protected readonly reduction = computed(() => {
    const { exhaustive, pruned } = this.study().pruning;
    return new Intl.NumberFormat(this.language() === 'es' ? 'es-AR' : 'en-US', {
      style: 'percent',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format((exhaustive - pruned) / exhaustive);
  });

  protected readonly formatStates = computed(() =>
    new Intl.NumberFormat(this.language() === 'es' ? 'es-AR' : 'en-US'),
  );
}
