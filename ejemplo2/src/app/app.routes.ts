import { Routes } from '@angular/router';
import { AlumnosComponent } from './components/alumnos/alumnos.component';
import { MaestrosComponent } from './components/maestros/maestros.component';
import { MateriasComponent } from './components/materias/materias.component';
import { GruposComponent } from './components/grupos/grupos.component';
import { CalificacionesComponent } from './components/calificaciones/calificaciones.component';

export const routes: Routes = [
    { path: '', redirectTo: 'alumnos', pathMatch: 'full' },
    { path: 'alumnos', component: AlumnosComponent },
    { path: 'maestros', component: MaestrosComponent },
    { path: 'materias', component: MateriasComponent },
    { path: 'grupos', component: GruposComponent },
    { path: 'calificaciones', component: CalificacionesComponent },
];