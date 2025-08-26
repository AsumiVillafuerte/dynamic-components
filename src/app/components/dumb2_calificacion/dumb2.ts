import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-dumb2',
  templateUrl: './dumb2.html',
  styleUrls: ['./dumb2.css'],
  standalone: true,
  imports: [CommonModule] 
})
export class Dumb2 {
  @Input() calificacion: number = 0;
  @Output() calificacionChange = new EventEmitter<number>();

  setCalificacion(valor: number) {
    this.calificacion = valor;
    this.calificacionChange.emit(valor);
  }
}


