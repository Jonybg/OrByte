import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AlertsService } from '../../../shared/components/alerts/alert.component';
import { AuthService } from '../../../core/services/auth.service';
import { firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';
import { SessionService } from '../../../core/services/session.service';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private alerts  = inject(AlertsService);
  private authService = inject(AuthService);
  private router = inject(Router)
  private sessionService = inject(SessionService);

  loading = false;
  form = new FormGroup({
    correo: new FormControl("", [Validators.required, Validators.email]),
    contrasena: new FormControl("", [Validators.required])
  });

  async login() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    try {
      const raw = this.form.getRawValue();
      
      const datosLogin = {
        identifier: raw.correo?.trim().toLowerCase() ?? '', 
        contrasena: raw.contrasena ?? ''                  
      };

      const respuesta = await firstValueFrom(this.authService.login(datosLogin));
      
      localStorage.setItem('token', respuesta.token);
      console.log(respuesta)

      localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));
      this.sessionService.iniciarContador();


    this.alerts.loginSuccess();
    const destino = respuesta.usuario.perfil === 'administrador' ? '/admin/usuarios' : '/home/publicaciones';
    setTimeout(() => {
      this.router.navigate([destino]);
    }, 1500);

    } catch (err: any) {
  const mensaje = err.error?.message ?? '';
  console.log('mensaje del error:', mensaje);
  
  if (mensaje.includes('deshabilitada')) {
    this.alerts.cuentaDeshabilitada();
  } else if (err.status === 401 || err.status === 400) {
    this.alerts.loginFail();
  } else {
    this.alerts.registerFail();
  }
} finally {
  this.loading = false;
}
  }
}