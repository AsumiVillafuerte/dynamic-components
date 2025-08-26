import { Component } from '@angular/core';
import { SmartComponent } from './components/smart/smart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SmartComponent],
  templateUrl: './app.html'
})
export class App {}

