import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dumb1 } from '../dumb1_filtro/dumb1';
import { Dumb2 } from '../dumb2_calificacion/dumb2';
import { Dumb3 } from '../dumb3_reserva/dumb3';

@Component({
  selector: 'app-smart',
  standalone: true,
  imports: [CommonModule, Dumb1, Dumb2, Dumb3],
  templateUrl: './smart.html',
  styleUrls: ['./smart.css']
})
export class SmartComponent {
  habitaciones = [
    { nombre: 'Habitación 101', tipo: 'Doble' },
    { nombre: 'Habitación 102', tipo: 'Sencilla' },
    { nombre: 'Habitación 103', tipo: 'Suite' }
  ];

  filtro = '';
  calificacion = 0;
  fecha: Date | null = null;

  actualizarFiltro(valor: string) {
    this.filtro = valor;
  }

  actualizarCalificacion(valor: number) {
    this.calificacion = valor;
  }


  actualizarFecha(valor: Date | null) {
    this.fecha = valor;
  }

  get habitacionesFiltradas() {
    if (!this.filtro) return this.habitaciones;
    return this.habitaciones.filter(h => 
      h.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }
}
