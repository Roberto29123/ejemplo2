import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './grupos.component.html',
  styleUrl: './grupos.component.css'
})
export class GruposComponent {
  
  listaMaterias = [
    { id: 1, nombre: 'Matemáticas' },
    { id: 2, nombre: 'Historia' },
    { id: 3, nombre: 'Programación' }
  ];

  listaMaestros = [
    { id: 1, nombre: 'Roberto Gomez' },
    { id: 2, nombre: 'Laura Sanchez' }
  ];

  nuevoGrupo = {
    nombre: '',
    materiaSeleccionada: '',
    maestroSeleccionado: ''
  };

  listaGrupos: any[] = [];

  crearGrupo() {
    if (this.nuevoGrupo.nombre && this.nuevoGrupo.materiaSeleccionada && this.nuevoGrupo.maestroSeleccionado) {
      this.listaGrupos.push({ ...this.nuevoGrupo });
      
      this.nuevoGrupo = { nombre: '', materiaSeleccionada: '', maestroSeleccionado: '' };
      alert('Grupo creado exitosamente');
    } else {
      alert('Por favor selecciona materia, maestro y asigna un nombre al grupo');
    }
  }
}