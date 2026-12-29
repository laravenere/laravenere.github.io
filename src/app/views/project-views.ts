import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LanguageService } from '../language.service';
import { localize as l } from '../models';
import { copy } from '../profile';
import { projectCatalog, projectFilters } from '../project-catalog';
import { ProjectComponent } from '../project.component';

@Component({
  imports: [RouterLink],
  templateUrl: './projects.html',
})
export class ProjectsView {
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap);

  protected readonly lang = inject(LanguageService).language;
  protected readonly copy = copy;
  protected readonly filters = projectFilters;
  protected readonly viewProject = l('View project', 'Ver proyecto');
  protected readonly filterLabel = l('Filter by category', 'Filtrar por categoría');
  protected readonly filter = computed(() =>
    this.filters.find(option => option.id === this.query()?.get('category'))?.id ?? 'all',
  );
  private readonly results = computed(() =>
    projectCatalog.filter(entry => this.filter() === 'all' || this.filter() === entry.filter),
  );
  protected readonly featured = computed(() => this.results().find(entry => entry.feature)?.project);
  protected readonly projects = computed(() => this.results().filter(entry => !entry.feature && !entry.secondary));
  protected readonly selectedWork = computed(() => this.results().filter(entry => entry.secondary));
}

@Component({
  imports: [RouterLink, ProjectComponent],
  templateUrl: './project-detail.html',
})
export class ProjectDetailView {
  readonly slug = input<string>();
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap);
  protected readonly backQuery = computed(() =>
    this.slug() === 'ecommerce-management-system' && this.query()?.get('category') === 'academic'
      ? { category: 'personal' }
      : undefined,
  );

  protected readonly lang = inject(LanguageService).language;
  protected readonly project = computed(() => projectCatalog.find(entry => entry.project.id === this.slug())?.project);
  protected readonly back = l('Back to projects', 'Volver a proyectos');
  protected readonly missing = l('Project not found', 'No se encontró el proyecto');
}
