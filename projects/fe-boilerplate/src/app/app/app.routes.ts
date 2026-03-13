import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./containers/home/home.component').then((m) => m.HomeComponent),
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('../../dashboard/dashboard.routes').then((feature) => feature.routes),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
