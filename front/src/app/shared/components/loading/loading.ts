import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loading',
  imports: [],
  templateUrl: './loading.html',
  styleUrl: './loading.css',
})
export class Loading implements OnInit {
  private router = inject(Router);
  private authService = inject(AuthService);

  ngOnInit() {
    const token = localStorage.getItem('token');

    if (!token) {
      setTimeout(() => this.router.navigate(['/auth/login']), 1500);
      return;
    }

    this.authService.autorizar().subscribe({
      next: (usuario) => {
        localStorage.setItem('usuario', JSON.stringify(usuario));
        const destino = usuario.perfil === 'administrador' ? '/admin/usuarios' : '/home/publicaciones';
        setTimeout(() => this.router.navigate([destino]), 1500);
      },
      error: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        setTimeout(() => this.router.navigate(['/auth/login']), 1500);
      }
    });
  }
}