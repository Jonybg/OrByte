import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { AlertsService } from '../../../shared/components/alerts/alert.component';
import { Router } from '@angular/router';
import { fechaMaximaValidator } from '../../../shared/validadores/fechaMaximaValidator';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private router = inject(Router)
  private alerts = inject(AlertsService)
  private authService = inject(AuthService)
  loading   = false;
  imagenFile = signal<File | null>(null);
  imagenPreview = signal<string | null>(null);
  

form = new FormGroup({
  nombre: new FormControl("",[Validators.required,Validators.minLength(2),Validators.maxLength(10)]),
  apellido : new FormControl("",[Validators.required,Validators.minLength(2),Validators.maxLength(10)]),
  correo: new FormControl("",[Validators.required,Validators.email]),
  username : new FormControl("",[Validators.required, Validators.minLength(3),Validators.maxLength(15), Validators.pattern(/^[a-zA-Z0-9]+$/)]),
  contrasena: new FormControl("",[Validators.required,Validators.pattern(/^(?=.*[A-Z])(?=.*\d).{8,}$/)]),
  perfil: new FormControl("usuario", [Validators.required]),
  repetirContraseña: new FormControl("", [Validators.required]),
  fechaNacimiento : new FormControl("",[Validators.required,fechaMaximaValidator('2013-06-10')]),
  descripcion: new FormControl('', [ Validators.required, Validators.minLength(10),Validators.maxLength(200)]),
})


async register(){
  if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
  if (!this.imagenFile()) {
      alert('Por favor, seleccione una imagen de perfil');
      return;
    }

  this.loading = true;

  try {
    const raw = this.form.getRawValue();
    const datosRegistro : Record<string, any>= {
      nombre:          raw.nombre?.trim(),
      apellido:        raw.apellido?.trim(),
      correo:          raw.correo?.trim().toLowerCase(),
      username:        raw.username?.trim().toLowerCase(),
      contrasena:      raw.contrasena,
      perfil:          raw.perfil || 'usuario',
      fechaNacimiento: raw.fechaNacimiento,
      descripcion:     raw.descripcion?.trim()
    };

    const formData = new FormData();

    Object.keys(datosRegistro).forEach(key => {
      if (datosRegistro[key] !== null && datosRegistro[key] !== undefined) {
        formData.append(key, datosRegistro[key]);
      }
    });
    formData.append('imagenPerfil', this.imagenFile()!);

    const respuesta = await firstValueFrom(this.authService.registrar(formData));
    
    localStorage.setItem('token', respuesta.token);
    this.alerts.registerSuccess()
    this.form.reset();
    this.router.navigate(['/login']);
   
    
 } catch (err: any) {
  console.error('Error atrapado:', err);
  
  const errorMessage = err.error?.message;

  if (err.status === 400 || err.status === 409) {
    if (typeof errorMessage === 'string') {
      const msgLow = errorMessage.toLowerCase();
      
      if (msgLow.includes('email') || msgLow.includes('mail') || msgLow.includes('correo')) {
        this.alerts.registerEmailYaExiste();
      } 
      else if (msgLow.includes('username') || msgLow.includes('usuario') || msgLow.includes('uso')) {
        this.alerts.registerUsernameYaExiste(); 
      } 
      else {
        this.alerts.registerFail();
      }
    } 
    else if (Array.isArray(errorMessage)) {
      const msgJoin = errorMessage.join(' ').toLowerCase();
      if (msgJoin.includes('email') || msgJoin.includes('mail') || msgJoin.includes('correo')) {
        this.alerts.registerEmailYaExiste();
      } else if (msgJoin.includes('username') || msgJoin.includes('usuario') || msgJoin.includes('uso')) {
        this.alerts.registerUsernameYaExiste();
      } else {
        this.alerts.registerFail();
      }
    }
    else {
      this.alerts.registerFail();
    }
  } else {
    this.alerts.registerFail();
  }
} finally {
  this.loading = false;
}
    
  }


  onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  
  if (input.files && input.files.length > 0) {
    const file = input.files[0];
    this.imagenFile.set(file); 
    const reader = new FileReader();
    reader.onload = () => {
      this.imagenPreview.set(reader.result as string); 
    };
    reader.readAsDataURL(file);
  }
}
 

  
}




  



