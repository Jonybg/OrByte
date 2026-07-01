import { Component, inject, OnInit, signal } from '@angular/core';
import { AdminUsersService } from '../../../core/services/admin-users.service';
import { AlertsService } from '../alerts/alert.component';
import { CrearUserModal } from '../crear-user-modal/crear-user-modal';
import { ResaltarActivoDirective } from "../../directives/resaltar-activo.directive";
import { TooltipDirective } from "../../directives/tooltip.directive";

@Component({
  selector: 'app-usuarios',
  imports: [CrearUserModal, ResaltarActivoDirective, TooltipDirective],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios implements OnInit {
  private usersService = inject(AdminUsersService);
  private alerts = inject(AlertsService);

  usuarios = signal<any[]>([]);
  cargando = signal(false);
  mostrarModal = signal(false);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.usersService.listar().subscribe({
      next: (data) => {
        this.usuarios.set(data);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  onUsuarioCreado(nuevo: any): void {
    this.usuarios.update(lista => [nuevo, ...lista]);
  }

  async toggleActivo(usuario: any): Promise<void> {
    const confirmado = await this.alerts.confirmarAccion(!usuario.activo);
    if (!confirmado) return;

    const accion = usuario.activo
      ? this.usersService.deshabilitar(usuario._id)
      : this.usersService.habilitar(usuario._id);

    accion.subscribe({
      next: () => {
        this.usuarios.update(lista =>
          lista.map(u => u._id === usuario._id ? { ...u, activo: !u.activo } : u)
        );
      },
    });
  }
}