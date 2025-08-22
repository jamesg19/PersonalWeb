import { Routes, RouterModule} from '@angular/router';
import { NgModule } from '@angular/core';
import { EstudiantePerfil } from './estudiante-perfil/estudiante-perfil';

// Importaciones de Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar'; // Puede que necesites este para la barra de navegación
import { MatIconModule } from '@angular/material/icon'; // Para iconos

export const routes: Routes = [
  { path: 'perfil', component: EstudiantePerfil },
  { path: '**', redirectTo: 'perfil' } // Redirige cualquier otra URL a /perfil
];

@NgModule({
  imports: [RouterModule.forRoot(routes),MatCardModule],
  exports: [RouterModule]
})
export class AppRoutingModule { }
