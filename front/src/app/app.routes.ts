import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  
  {
    path: '',
    loadComponent: () => import('./layouts/auth-layout/auth-layout').then(m=>m.AuthLayout),
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register').then(m => m.Register)
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      }
    ]
  },

  {
    path: 'home',
    canActivate:[authGuard],
    loadComponent: () => import('./layouts/main-layout/main-layout').then(m=>m.MainLayout),
    children: [
      {
        path: 'publicaciones',
        loadComponent: () => import('./features/posts/publicaciones/publicaciones').then(m =>m.Publicaciones )
      },
      {
        path: 'mi-perfil',
        loadComponent: () => import('./features/profile/mi-perfil/mi-perfil').then(m => m.MiPerfil)
      }
    ]
  },

  {
    path: 'admin',
    canActivate:[authGuard],
    loadComponent: () => import('./layouts/admin-layout/admin-layout').then(m => m.AdminLayout),
    children: []
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];