import { Service, signal, computed } from '@angular/core';

export type Theme = 'light' | 'dark';

@Service({
  autoProvided: true,
})
export class ThemeService {
  theme = signal<Theme>((localStorage.getItem('theme') as Theme) ?? 'light');

  isDark = computed(() => this.theme() === 'dark');

  constructor() {
    document.documentElement.classList.toggle('dark', this.isDark());
  }

  toggleTheme(): void {
    this.theme.update((theme) => (theme === 'light' ? 'dark' : 'light'));

    document.documentElement.classList.toggle('dark', this.isDark());

    localStorage.setItem('theme', this.theme());
  }
}
