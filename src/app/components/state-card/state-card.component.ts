import { Component, Input } from '@angular/core';
import { StatCardItem } from '../../models/dashboard.model';
@Component({
  selector: 'app-state-card',
  templateUrl: './state-card.component.html',
  styleUrls: ['./state-card.component.scss']
})
export class StateCardComponent {
  @Input() card!: StatCardItem;

  getIconClass(type: StatCardItem['iconType']): string {
    switch (type) {
      case 'balance':
        return 'pi pi-wallet';
      case 'income':
        return 'pi pi-dollar';
      case 'savings':
        return 'pi pi-credit-card';
      case 'expenses':
        return 'pi pi-chart-line';
    }
  }
}
