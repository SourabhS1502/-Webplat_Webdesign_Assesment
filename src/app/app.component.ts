import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'dashboard-assignment';
  isSidebarCollapsed = false;
  isMobileMenuOpen = false;
  isDarkMode = false;
  searchTerm = '';

  toggleDesktopSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  onToggleDarkMode(enabled: boolean): void {
    this.isDarkMode = enabled;
    document.body.classList.toggle('dark-theme', enabled);
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
  }
}
