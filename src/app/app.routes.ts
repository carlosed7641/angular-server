import { Routes } from '@angular/router';
import { LayoutComponent } from './characters/layout/layout.component';

export const routes: Routes = [
  {
    path: 'characters',
    component: LayoutComponent,
    children: [
      {
        path: 'all',
        title: "All Characters",
        loadComponent: () =>  import('./characters/pages/all-characters/all-characters.component')
      },
      {
        path: 'by-gender',
        title: "Characters By Gender",
        loadComponent: () =>  import('./characters/pages/by-type/by-type.component')
      },
      {
        path: 'by-status',
        title: "Characters By Status",
        loadComponent:  () =>  import('./characters/pages/by-type/by-type.component')
      },
      {
        path: '**',
        redirectTo: 'all',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'characters'
  }
];
