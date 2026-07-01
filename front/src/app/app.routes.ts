import { authGuard, loadingGuard } from './core/guards/auth.guard';
import { Routes } from '@angular/router';


export const routes: Routes = [
  {
    path: 'loading',
    loadComponent: () => import('./shared/components/loading/loading').then(m => m.Loading)
  },

  {
    path: '',
    redirectTo: '/loading',
    pathMatch: 'full'
  },

  {
    path: 'auth',
    loadComponent: () => import('./layouts/auth-layout/auth-layout').then(m => m.AuthLayout),
    children: [
      { path: 'login', loadComponent: () => import('./features/auth/login/login').then(m => m.Login) },
      { path: 'register', loadComponent: () => import('./features/auth/register/register').then(m => m.Register) },
    ]
  },

  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('./layouts/main-layout/main-layout').then(m => m.MainLayout),
    children: [
      { path: 'publicaciones', loadComponent: () => import('./features/posts/publicaciones/publicaciones').then(m => m.Publicaciones) },
      { path: 'mi-perfil', loadComponent: () => import('./features/profile/mi-perfil/mi-perfil').then(m => m.MiPerfil) }
    ]
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./layouts/admin-layout/admin-layout').then(m => m.AdminLayout),
    children: [
      { path: 'usuarios', loadComponent: () => import('./shared/components/usuarios/usuarios').then(m => m.Usuarios) },
      { path: 'publicaciones', loadComponent: () => import('./features/posts/publicaciones/publicaciones').then(m => m.Publicaciones) },
      { path: 'mi-perfil', loadComponent: () => import('./features/profile/mi-perfil/mi-perfil').then(m => m.MiPerfil) },
      {path:  'estadisticas',loadComponent:()=>import('./shared/components/dashboard/estadisticas/estadisticas').then(m=>m.Estadisticas)},
      { path: '', redirectTo: 'usuarios', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: '/loading' }
];