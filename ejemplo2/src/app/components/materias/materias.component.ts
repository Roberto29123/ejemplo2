import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-materias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './materias.component.html',
  styleUrl: './materias.component.css'
})
export class MateriasComponent {
  nuevaMateria = {
    nombre: '',
    codigo: '',
    creditos: null
  };

  listaMaterias: any[] = [
    { nombre: 'Matemáticas I', codigo: 'MAT101', creditos: 8 },
    { nombre: 'Historia Universal', codigo: 'HIS202', creditos: 6 }
  ];

  agregarMateria() {
    if (this.nuevaMateria.nombre && this.nuevaMateria.codigo) {
      this.listaMaterias.push({ ...this.nuevaMateria });
      this.nuevaMateria = { nombre: '', codigo: '', creditos: null };
      alert('Materia creada con éxito');
    } else {
      alert('Datos incompletos');
    }
  }
}