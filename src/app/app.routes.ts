import { Routes } from '@angular/router';
import { ProduccionComponent } from './produccion/produccion';
import { SalasComponent } from './salas/salas';

export const routes: Routes = [
  { path: '', redirectTo: '/produccion', pathMatch: 'full' },
  { path: 'produccion', component: ProduccionComponent },
  { path: 'salas', component: SalasComponent },
];