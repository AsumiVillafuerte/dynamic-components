import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // ✅ Import CommonModule

@Component({
  selector: 'app-dumb1',
  templateUrl: './dumb1.html',
  styleUrls: ['./dumb1.css'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule   
  ]
})
export class Dumb1 {
  @Input() habitaciones: any[] = [];
  @Output() filtroChange = new EventEmitter<string>();

  filtro: string = '';

  aplicarFiltro() {
    this.filtroChange.emit(this.filtro);
  }
}

