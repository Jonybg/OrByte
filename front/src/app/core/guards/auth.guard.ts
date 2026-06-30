import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, catchError, of } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) return of(true);

  const token = localStorage.getItem('token');
  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  return authService.autorizar().pipe(
    map(() => true),
    catchError(() => {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      router.navigate(['/login']);
      return of(false);
    })
  );
};

import { timer } from 'rxjs';
import { switchMap } from 'rxjs/operators';

export const loadingGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) return of(false);

  const token = localStorage.getItem('token');
  if (!token) {
    return timer(1500).pipe(
      map(() => {
        router.navigate(['/login']);
        return false;
      })
    );
  }

  return timer(1500).pipe(
    switchMap(() => authService.autorizar()),
    map(() => {
      router.navigate(['/home/publicaciones']);
      return false;
    }),
    catchError(() => {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      router.navigate(['/login']);
      return of(false);
    })
  );
};