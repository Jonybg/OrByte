import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavAdmin } from '../../shared/components/nav-admin/nav-admin';
@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet,NavAdmin],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {}
