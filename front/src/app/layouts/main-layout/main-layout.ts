import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from '../../shared/components/nav/nav';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet,Nav],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {}
