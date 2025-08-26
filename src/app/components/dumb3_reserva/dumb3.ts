import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-dumb3',
  templateUrl: './dumb3.html',
  styleUrls: ['./dumb3.css'],
  standalone: true,
  imports: [CommonModule]
})
export class Dumb3 {
  @Input() fechaSeleccionada: Date | null = null;

  @Output() fechaChange = new EventEmitter<Date | null>();

seleccionarFecha(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.value) {
    const [year, month, day] = input.value.split('-').map(Number);

    this.fechaSeleccionada = new Date(year, month - 1, day);

    this.fechaChange.emit(this.fechaSeleccionada);
  } else {
    this.fechaSeleccionada = null;
    this.fechaChange.emit(null);
  }
}
}
