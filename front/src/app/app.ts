import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { SessionService } from './core/services/session.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

    private router = inject(Router);
    private sessionService = inject(SessionService);


  constructor() {
    this.router.navigate(['/loading']);
  }

    ngOnInit() {
    if (localStorage.getItem('token')) {
      this.sessionService.iniciarContador();
    }
  }
 
}
