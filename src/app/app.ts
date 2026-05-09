import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './nav/nav';
import { Proba } from './proba/proba';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, Proba],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('webalkalmazas');
}
