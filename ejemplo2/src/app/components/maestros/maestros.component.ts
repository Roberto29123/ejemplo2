import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-maestros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './maestros.component.html',
  styleUrl: './maestros.component.css'
})
export class MaestrosComponent {
  nuevoMaestro = {
    nombre: '',
    correo: '',
    clave: ''
  };

  listaMaestros: any[] = [
    { nombre: 'Roberto Gomez', correo: 'roberto@escuela.com', clave: 'M001' },
    { nombre: 'Laura Sanchez', correo: 'laura@escuela.com', clave: 'M002' }
  ];

  agregarMaestro() {
    if (this.nuevoMaestro.nombre && this.nuevoMaestro.correo) {
      this.listaMaestros.push({ ...this.nuevoMaestro });
      this.nuevoMaestro = { nombre: '', correo: '', clave: '' };
      alert('Maestro registrado correctamente');
    } else {
      alert('Llena todos los campos');
    }
  }
}