import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../../core/models/user.model';
@Component({
  selector: 'app-publicaciones',
  imports: [],
  templateUrl: './publicaciones.html',
  styleUrl: './publicaciones.css',
})
export class Publicaciones implements OnInit {

  user = signal<User | null>(null)

  ngOnInit(): void {
    const userJson = localStorage.getItem('user')
    if(userJson){
      this.user.set(JSON.parse(userJson) as User);
    }
  }


}
