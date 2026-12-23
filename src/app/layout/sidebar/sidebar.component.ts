import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
 @Input() collapsed = false;
  @Input() mobileOpen = false;
  @Input() darkMode = false;

  @Output() toggleCollapse = new EventEmitter<void>();
  @Output() closeMobile = new EventEmitter<void>();
  @Output() darkModeChange = new EventEmitter<boolean>();

  activeMenu = 'Dashboard';

  mainNav = [
    { label: 'Dashboard', icon: 'pi pi-th-large' },
    { label: 'Analytics', icon: 'pi pi-chart-bar' },
    { label: 'My Wallet', icon: 'pi pi-wallet' },
    { label: 'Account', icon: 'pi pi-user' },
    { label: 'Settings', icon: 'pi pi-cog' }
  ];

  secondaryNav = [
    { label: 'Security', icon: 'pi pi-shield' },
    { label: 'Help Center', icon: 'pi pi-info-circle' }
  ];

  selectMenu(label: string): void {
    this.activeMenu = label;
    if (window.innerWidth < 992) {
      this.closeMobile.emit();
    }
  }

  onToggleClick(): void {
    if (window.innerWidth < 992) {
      this.closeMobile.emit();
    } else {
      this.toggleCollapse.emit();
    }
  }

  onDarkModeToggle(): void {
    this.darkModeChange.emit(!this.darkMode);
  }
}
