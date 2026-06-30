import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { User } from '../../../core/models/user.model';
import { Publicacion } from '../../../core/models/publicacion';
import { PublicacionesService, FiltrosPublicaciones } from '../../../core/services/publicaciones.service';
import { LikePayload, PublicacionCard } from '../../../shared/components/publicacion-card/publicacion-card';
import { AuthService } from '../../../core/services/auth.service';
import { PublicacionDetalleComponent } from '../../../shared/components/publicacion-detalle.component/publicacion-detalle.component';
@Component({
  selector: 'app-publicaciones',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PublicacionCard, PublicacionDetalleComponent],
  templateUrl: './publicaciones.html',
  styleUrls: ['./publicaciones.css'],
})
export class Publicaciones implements OnInit {
  private pubService = inject(PublicacionesService);
  private fb = inject(FormBuilder);
  authService = inject(AuthService)
  user = signal<User | null>(null);
  publicaciones = signal<Publicacion[]>([]);
  imagenPreview = signal<string | null>(null);
  publicacionSeleccionada: any = null;
  creando = false;
  cargando = false;
  loadingPublicacion = false;
  loadingLike = false;
  
  paginaActual = 1;
  limitePorPagina = 5;
  hayMas = true;
  ordenActual: 'fecha' | 'likes' = 'fecha';

  form = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]],
    descripcion: ['', [Validators.required, Validators.minLength(10)]],
    imagen: [null, Validators.required]
  });

  imagenSeleccionada: File | null = null;

  ngOnInit(): void {
    const userJson = localStorage.getItem('user');
    if (userJson) this.user.set(JSON.parse(userJson) as User);
    this.cargarDatos(true);
  }

  cargarDatos(reset: boolean = false): void {
    if (reset) {
      this.paginaActual = 1;
      this.publicaciones.set([]);
    }

    this.cargando = true;
    
    const filtros: FiltrosPublicaciones = {
      page: this.paginaActual,
      limit: this.limitePorPagina,
      sortBy: this.ordenActual
    };

    this.pubService.listar(filtros).subscribe({
      next: (res: any) => {
        const nuevas = res.data;
        this.publicaciones.update(actuales => reset ? nuevas : [...actuales, ...nuevas]);
        this.hayMas = nuevas.length === this.limitePorPagina;
        this.cargando = false;
      },
      error: () => (this.cargando = false)
    });
  }

  cambiarOrden(orden: 'fecha' | 'likes'): void {
    this.ordenActual = orden;
    this.cargarDatos(true);  
  }

  cargarMas(): void {
    this.paginaActual++;
    this.cargarDatos(false); 
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      const file = input.files[0];
      this.imagenSeleccionada = file;
      this.form.patchValue({ imagen: file as any });
      
      const reader = new FileReader();
      reader.onload = () => this.imagenPreview.set(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  toggleForm(): void { this.creando = !this.creando; }

  submit(): void {
    if (this.form.invalid) return;
    this.loadingPublicacion = true;
    
    this.pubService.crear(this.form.value as any, this.imagenSeleccionada!).subscribe({
      next: () => {
        this.form.reset();
        this.imagenPreview.set(null);
        this.creando = false;
        this.loadingPublicacion = false;
        this.cargarDatos(true);
      },
      error: () => (this.loadingPublicacion = false)
    });
  }

onLikeToggle(evento: LikePayload): void {
  const obs$ = evento.accion === 'like' 
    ? this.pubService.darLike(evento.id) 
    : this.pubService.quitarLike(evento.id);

  obs$.subscribe(() => {
    this.publicaciones.update(lista =>
      lista.map(pub => {
        if (pub._id !== evento.id) return pub;
        
        const newLikes = evento.accion === 'like'
          ? [...(pub.likes || []), this.authService.getUsuario()!._id]
          : (pub.likes || []).filter(id => id !== this.authService.getUsuario()!._id);
          
        return { ...pub, likes: newLikes };
      })
    );
  });
}

 onEliminar(id: string): void {
  this.pubService.eliminar(id).subscribe({
    next: () => {
      this.publicaciones.update((actuales) =>
        actuales.filter((pub) => pub._id !== id),
      );
    },
    error: () => {
    },
  });

}

abrirDetalle(pub: any) {
  this.publicacionSeleccionada = pub;
}


}