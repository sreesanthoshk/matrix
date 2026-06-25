import { Component } from '@angular/core';
import { MatrixManager } from './features/matrix-manager/matrix-manager';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatrixManager],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}