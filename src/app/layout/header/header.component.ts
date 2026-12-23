import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() menuClick = new EventEmitter<void>();
  @Output() searchChange = new EventEmitter<string>();

  searchText = '';

  onSearchInput(): void {
    this.searchChange.emit(this.searchText);
  }
}
