import {Component,inject,Input,OnInit,SimpleChanges,Output,EventEmitter, ChangeDetectorRef} from '@angular/core';
import { Publicacion } from '../../../core/models/publicacion';
import { AuthService } from '../../../core/services/auth.service';
import { DatePipe } from '@angular/common';
import { AlertsService } from '../alerts/alert.component';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { ResaltarHoverDirective } from "../../directives/resaltar-hover.directive";
export interface LikePayload {
  id: string;
  accion: 'like' | 'unlike';
}

@Component({
  selector: 'app-publicacion-card',
  imports: [DatePipe, TruncatePipe, ResaltarHoverDirective],
  templateUrl: './publicacion-card.html',
  styleUrl: './publicacion-card.css',
})
export class PublicacionCard implements OnInit {
  private authService = inject(AuthService);
  private cdr         = inject(ChangeDetectorRef);
  alerta              = inject(AlertsService);

  @Input() publicacion?: Publicacion;
  @Output() likeToggle = new EventEmitter<LikePayload>();
  @Output() eliminar   = new EventEmitter<string>();
  @Output() abrirDetalle = new EventEmitter<any>();
  usuarioId       = '';
  perfil          = '';
  yaDioLike       = false;
  esMiPublicacion = false;
  autorData       = { _id: '', username: 'Usuario', imagenPerfil: '' };

  private cargarUsuario(): void {
    if (this.usuarioId) return;
    const u = this.authService.getUsuario() as any;
    if (u) {
      this.usuarioId = u._id;
      this.perfil    = u.perfil;
    }
  }

  ngOnInit(): void {
    this.cargarUsuario();
    this.recalcular();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['publicacion']) {
      this.cargarUsuario(); 
      this.recalcular();
      this.cdr.markForCheck();
    }
  }

private recalcular(): void {
  if (!this.publicacion) return;

  const a = this.publicacion.autor as any;
  if (a) {
    this.autorData = {
      _id: (typeof a === 'object' && a._id) ? a._id.toString() : a.toString(),
      username: a.username || 'Usuario',
      imagenPerfil: a.imagenPerfil || '',
    };
  }

  const likes = (this.publicacion.likes ?? [])
    .filter(l => l != null)
    .map(l => (typeof l === 'object' && l !== null && '_id' in l) 
      ? (l as any)._id.toString() 
      : l.toString()
    );
  
  this.yaDioLike = likes.includes(this.usuarioId.toString());
  
  this.esMiPublicacion = this.usuarioId !== '' && 
                         this.autorData._id === this.usuarioId.toString();
                         
  console.log('--- RECALCULAR FINALIZADO ---');
  console.log('Autor ID:', this.autorData._id, 'Usuario ID:', this.usuarioId);
}

toggleLike(): void {
  this.yaDioLike = !this.yaDioLike; 
  
  this.likeToggle.emit({ id: this.publicacion!._id, accion: this.yaDioLike ? 'like' : 'unlike' });
}
  async onEliminar(): Promise<void> {
    const confirmado = await this.alerta.confirmarEliminar();
    if (confirmado) this.eliminar.emit(this.publicacion?._id);
  }
}