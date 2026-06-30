import { Component, effect, EventEmitter, inject, Input, OnChanges, Output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ComentariosService } from '../../../core/services/comentarios.service';
import { AuthService } from '../../../core/services/auth.service';
import { Comentario } from '../../../core/models/Comentario';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-publicacion-detalle',
  imports: [DatePipe, FormsModule],
  templateUrl: './publicacion-detalle.component.html',
  styleUrl: './publicacion-detalle.component.css',
})
export class PublicacionDetalleComponent implements OnChanges {
  @Input() publicacion: any;
  @Output() cerrar = new EventEmitter();

  nuevoComentario = '';
  comentarios = signal<Comentario[]>([]);
  publicacionSeleccionada: any = null;

  private comentariosService = inject(ComentariosService);
  private authService = inject(AuthService);

  cargando = signal(false);
  enviando = signal(false);
  hayMas = signal(false);
  editandoId: string | null = null;
  mensajeEditado = '';

  paginaActual = 1;
  readonly limite = 4;

  get usuarioActual() {
    return this.authService.getUsuario();
  }

  constructor() {
    effect(() => {
      const id = this.comentariosService.comentarioAgregado();
      if (id && id === this.publicacion?._id) {
        this.resetYCargar();
      }
    });
  }

  ngOnChanges(): void {
    if (this.publicacion?._id) {
      this.resetYCargar();
    }
  }

  resetYCargar(): void {
    this.comentarios.set([]);
    this.paginaActual = 1;
    this.cargarComentarios();
  }

  cargarComentarios(): void {
    this.cargando.set(true);
    this.comentariosService.listar(this.publicacion._id, this.paginaActual, this.limite).subscribe({
      next: (res) => {
        const data = res?.data;
        if (Array.isArray(data)) {
          this.comentarios.update(lista => [...lista, ...data]);
          this.hayMas.set(data.length === this.limite);
        }
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  cargarMas(): void {
    this.paginaActual++;
    this.cargarComentarios();
  }

  enviarComentario(): void {
    if (!this.nuevoComentario.trim()) return;
    this.enviando.set(true);

    this.comentariosService.crear(this.publicacion._id, this.nuevoComentario.trim()).subscribe({
      next: (nuevo) => {
        const usuario = this.usuarioActual;
        const comentarioCompleto: Comentario = {
          ...nuevo,
          usuarioId: {
            _id: usuario?._id ?? '',
            username: usuario?.username ?? '',
            imagenPerfil: usuario?.imagenPerfil ?? '',
          }
        };
        this.comentarios.update(lista => [...lista, comentarioCompleto]);
        this.nuevoComentario = '';
        this.enviando.set(false);
      },
      error: () => this.enviando.set(false),
    });
  }

  iniciarEdicion(c: Comentario): void {
    this.editandoId = c._id;
    this.mensajeEditado = c.mensaje;
  }

  guardarEdicion(c: Comentario): void {
    if (!this.mensajeEditado.trim()) return;
    this.comentariosService.editar(this.publicacion._id, c._id, this.mensajeEditado.trim()).subscribe({
      next: (actualizado) => {
        this.comentarios.update(lista =>
          lista.map(x => x._id === c._id ? { ...x, ...actualizado } : x)
        );
        this.editandoId = null;
      }
    });
  }

  cancelarEdicion(): void {
    this.editandoId = null;
  }

  esMio(c: Comentario): boolean {
    const uid = this.usuarioActual?._id;
    const autorId = typeof c.usuarioId === 'object' ? c.usuarioId._id : c.usuarioId;
    return uid === autorId;
  }

  abrirDetalle(pub: any) {
    this.publicacionSeleccionada = pub;
  }

  cerrarDetalle() {
    this.publicacionSeleccionada = null;
  }

  cerrarModal() {
    this.cerrar.emit();
  }
}