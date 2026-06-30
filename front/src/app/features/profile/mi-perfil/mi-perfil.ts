import { Component, inject, OnInit, signal } from '@angular/core';
import { PublicacionesService } from '../../../core/services/publicaciones.service';
import { User } from '../../../core/models/user.model';
import { Publicacion } from '../../../core/models/publicacion';
import { PublicacionCard } from "../../../shared/components/publicacion-card/publicacion-card";
import { PublicacionDetalleComponent } from "../../../shared/components/publicacion-detalle.component/publicacion-detalle.component";

@Component({
  selector: 'app-mi-perfil',
  imports: [PublicacionCard, PublicacionDetalleComponent],
  templateUrl: './mi-perfil.html',
  styleUrl: './mi-perfil.css',
})
export class MiPerfil implements OnInit {

  private pubService = inject(PublicacionesService)
  user = signal<User| null>(null);
  misPublicaciones = signal<Publicacion[]>([]);
  cargando = false;
  publicacionSeleccionada: any = null;

ngOnInit(): void {
    const userJson = localStorage.getItem('usuario');

    if (userJson) {
      const userData = JSON.parse(userJson);
      this.user.set(userData);
      console.log('ID del usuario actual:', userData._id);
      this.cargarMisPublicaciones(userData._id);
    }
  }

  abrirDetalle(pub: any) {
  this.publicacionSeleccionada = pub;
}


cargarMisPublicaciones(userId: string): void {
  this.cargando = true;
  
  this.pubService.listar({ limit: 50, sortBy: 'fecha' }).subscribe({
    next: (res: any) => {
      const misPublicaciones = res.data.filter((pub: any) => 
        pub.autor && pub.autor._id === userId
      );

      this.misPublicaciones.set(misPublicaciones.slice(0, 3));
      this.cargando = false;
    },
    error: () => (this.cargando = false)
  });
}

}
