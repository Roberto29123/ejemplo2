import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calificaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calificaciones.component.html',
  styleUrl: './calificaciones.component.css'
})
export class CalificacionesComponent {
  
  listaAlumnos = [
    { id: 1, nombre: 'Juan Pérez' },
    { id: 2, nombre: 'Maria López' },
    { id: 3, nombre: 'Carlos Oviedo' }
  ];

  listaMaterias = [
    { id: 1, nombre: 'Matemáticas' },
    { id: 2, nombre: 'Programación Web' },
    { id: 3, nombre: 'Base de Datos' }
  ];

  nuevaCalificacion = {
    alumnoSeleccionado: '',
    materiaSeleccionada: '',
    calificacion: 0
  };

  historialCalificaciones: any[] = [];

  registrarCalificacion() {
    if (this.nuevaCalificacion.alumnoSeleccionado && this.nuevaCalificacion.materiaSeleccionada) {
      this.historialCalificaciones.push({
        alumno: this.nuevaCalificacion.alumnoSeleccionado,
        materia: this.nuevaCalificacion.materiaSeleccionada,
        nota: this.nuevaCalificacion.calificacion,
        fecha: new Date()
      });
      
      alert('Calificación registrada con éxito');
    } else {
      alert('Selecciona un alumno y una materia');
    }
  }
}