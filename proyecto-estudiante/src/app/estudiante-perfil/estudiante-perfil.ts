import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-estudiante-perfil',
  imports: [MatCardModule],
  templateUrl: './estudiante-perfil.html',
  styleUrl: './estudiante-perfil.css'
})
export class EstudiantePerfil implements OnInit {

  nombre: string = 'Juan Pérez';
  carne: string = '2023-1010';
  fotoUrl: string = 'https://picsum.photos/200/200'; // URL de una foto de ejemplo

  constructor() { }

  ngOnInit(): void {
  }
}
