import { Component, inject } from '@angular/core';
import { RouterLink ,RouterLinkActive} from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { RoleLabelPipe } from '../../pipes/rolelabel.pipe';

@Component({
  selector: 'app-nav',
  imports: [RouterLink,RouterLinkActive,RoleLabelPipe],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
    isMenuOpen = false;
    private authService = inject(AuthService)
    private router = inject(Router)
    user = this.authService.getUsuario()

  toggleMenu(){
    this.isMenuOpen  = !this.isMenuOpen;
  }

  closeMenu(){
    this.isMenuOpen = false;
  }

  logout(){
    this.authService.logout();
    this.closeMenu();
    this.router.navigate(['/login'])
  }


}
