import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';
import { About } from './about/about';

@Component({
  imports: [RouterOutlet,Header,],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('portfolio');
  protected readonly name = 'Sreerag N';
}
