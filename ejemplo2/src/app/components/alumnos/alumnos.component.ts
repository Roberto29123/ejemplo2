import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <--- OBLIGATORIO para usar ngModel

@Component({
  selector: 'app-alumnos',
  standalone: true,
  imports: [CommonModule, FormsModule], // <--- Importarlo aquí
  templateUrl: './alumnos.component.html',
  styleUrl: './alumnos.component.css'
})
export class AlumnosComponent {
  // Objeto para el formulario
  nuevoAlumno = {
    nombre: '',
    matricula: '',
    edad: null
  };

  listaAlumnos: any[] = [
    { nombre: 'Juan Pérez', matricula: 'UP123', edad: 20 },
    { nombre: 'Maria López', matricula: 'UP124', edad: 21 },
    { nombre: 'Carlos García', matricula: 'UP125', edad: 22 },
    { nombre: 'Karla Rivas', matricula: 'UP126', edad: 20 },
  ];

  agregarAlumno() {
    if(this.nuevoAlumno.nombre && this.nuevoAlumno.matricula) {

      this.listaAlumnos.push({...this.nuevoAlumno});
      
      this.nuevoAlumno = { nombre: '', matricula: '', edad: null };
      alert('Alumno registrado correctamente');
    } else {
      alert('Por favor llena los datos obligatorios');
    }
  }
}