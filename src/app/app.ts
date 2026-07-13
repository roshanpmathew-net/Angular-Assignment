import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './Shared/navbar/navbar';
import { Footer } from './Shared/footer/footer';
import { ThemeService } from './services/theme-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [ThemeService],
})
export class App {
  protected readonly title = signal('angular-app');
}
