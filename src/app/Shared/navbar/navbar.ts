import { Component, inject } from '@angular/core';
import { LucideBell, LucideUser, LucideMoon, LucideSun } from '@lucide/angular';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme-service';

@Component({
  selector: 'app-navbar',
  imports: [LucideBell, LucideUser, LucideMoon, LucideSun, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  themeService = inject(ThemeService);

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
