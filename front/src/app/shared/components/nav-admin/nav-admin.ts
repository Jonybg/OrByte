import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { RoleLabelPipe } from '../../pipes/rolelabel.pipe';
@Component({
  selector: 'app-nav-admin',
  imports: [RouterLink, RouterLinkActive,RoleLabelPipe],
  templateUrl: './nav-admin.html',
  styleUrl: './nav-admin.css',
})
export class NavAdmin {
  private authService = inject(AuthService);
  private router = inject(Router);
  isMenuOpen = false;
  user = this.authService.getUsuario()
  toggleMenu() { this.isMenuOpen = !this.isMenuOpen; }
  closeMenu() { this.isMenuOpen = false; }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
