import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { AlertsService } from '../../shared/components/alerts/alert.component';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private router = inject(Router);
  private authService = inject(AuthService);
  private alerts = inject(AlertsService);
  private timer: any;
  private interval: any;

 iniciarContador() {
  this.limpiarContador();
  let segundos = 10 * 60; 
  console.log('✅ Contador iniciado');

  this.interval = setInterval(() => {
    segundos--;

    if (segundos % 60 === 0) {
      console.log(`⏱ Sesión: ${Math.floor(segundos / 60)} minutos restantes`);
    }

    if (segundos === 5 * 60) { 
      this.mostrarAviso();
    }

    if (segundos <= 0) {
      this.cerrarSesion();
    }
  }, 1000);
}

  private async mostrarAviso() {
    const extender = await this.alerts.sesionPorVencer();
    if (extender) {
      this.extenderSesion();
    } else {
      this.cerrarSesion();
    }
  }

  extenderSesion() {
    this.authService.refresh().subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        this.iniciarContador();
      },
      error: () => this.cerrarSesion()
    });
  }

  cerrarSesion() {
    this.limpiarContador();
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  limpiarContador() {
    if (this.timer) clearTimeout(this.timer);
    if (this.interval) clearInterval(this.interval);
  }
}