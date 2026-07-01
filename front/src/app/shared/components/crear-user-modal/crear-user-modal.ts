import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { AdminUsersService } from '../../../core/services/admin-users.service';
import { AlertsService } from '../alerts/alert.component';


function fechaMaximaValidator(): ValidatorFn {
  return (control: AbstractControl) => {
    if (!control.value) return null;
    const fechaMax = new Date('2013-06-10');
    const fechaIngresada = new Date(control.value);
    return fechaIngresada > fechaMax ? { fechaMaxima: true } : null;
  };
}

@Component({
  selector: 'app-crear-user-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './crear-user-modal.html',
  styleUrl: './crear-user-modal.css',
})
export class CrearUserModal {
  @Output() cerrar = new EventEmitter<void>();
  @Output() creado = new EventEmitter<any>();

  private usersService = inject(AdminUsersService);
  private alerts = inject(AlertsService);

  imagenPreview = signal<string | null>(null);
  imagenFile = signal<File | null>(null);
  enviando = false;

  form = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(10)]),
    apellido: new FormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(10)]),
    correo: new FormControl('', [Validators.required, Validators.email]),
    username: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[a-zA-Z0-9]+$/),
      Validators.minLength(3),
      Validators.maxLength(15),
    ]),
    contrasena: new FormControl('', [
      Validators.required,
      Validators.pattern(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/),
      Validators.minLength(8),
    ]),
    repetirContrasena: new FormControl('', [Validators.required]),
    perfil: new FormControl('usuario', [Validators.required]),
    fechaNacimiento: new FormControl('', [Validators.required, fechaMaximaValidator()]),
    descripcion: new FormControl('', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]),
  });

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const archivo = input.files[0];
      this.imagenFile.set(archivo);
      const reader = new FileReader();
      reader.onload = () => this.imagenPreview.set(reader.result as string);
      reader.readAsDataURL(archivo);
    }
  }

  async crear(): Promise<void> {
    if (this.form.invalid || !this.imagenFile()) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.form.get('contrasena')?.value !== this.form.get('repetirContrasena')?.value) {
      return;
    }

    this.enviando = true;
    const raw = this.form.getRawValue();

    const formData = new FormData();
    formData.append('nombre', raw.nombre ?? '');
    formData.append('apellido', raw.apellido ?? '');
    formData.append('correo', raw.correo ?? '');
    formData.append('username', raw.username ?? '');
    formData.append('contrasena', raw.contrasena ?? '');
    formData.append('fechaNacimiento', raw.fechaNacimiento ?? '');
    formData.append('descripcion', raw.descripcion ?? '');
    formData.append('perfil', raw.perfil ?? 'usuario');
    formData.append('imagenPerfil', this.imagenFile()!);

    this.usersService.crear(formData).subscribe({
      next: (nuevo) => {
        this.alerts.usuarioCreadoExito();
        this.creado.emit(nuevo);
        this.enviando = false;
        this.cerrar.emit();
      },
      error: (err) => {
        this.enviando = false;
        if (err.error?.message?.includes('correo')) {
          this.alerts.registerEmailYaExiste();
        } else if (err.error?.message?.includes('usuario')) {
          this.alerts.registerUsernameYaExiste();
        } else {
          this.alerts.registerFail();
        }
      },
    });
  }
}
