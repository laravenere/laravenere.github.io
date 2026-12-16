import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { ContactView, EducationView, ExperienceView, HomeView } from './views/profile-views';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomeView },
  { path: 'experience', component: ExperienceView },
  { path: 'projects', loadComponent: () => import('./views/project-views').then(view => view.ProjectsView) },
  {
    path: 'projects/shopping-cart-backend',
    pathMatch: 'full',
    redirectTo: ({ queryParams }) => inject(Router).createUrlTree(['/projects', 'ecommerce-management-system'], { queryParams }),
  },
  { path: 'projects/:slug', loadComponent: () => import('./views/project-views').then(view => view.ProjectDetailView) },
  { path: 'education', component: EducationView },
  { path: 'about', loadComponent: () => import('./views/about.view').then(view => view.AboutView) },
  { path: 'contact', component: ContactView },
  { path: '**', redirectTo: '' },
];
