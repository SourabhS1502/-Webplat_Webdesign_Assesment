import { Component, Input, OnChanges } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';
import {
  SelectOption,
  StatCardItem,
  TransactionItem
} from '../../models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('260ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class DashboardComponent {
@Input() globalSearch = '';
  @Input() darkMode = false;

  fromDate: Date = new Date(2024, 4, 27);
  toDate: Date = new Date(2024, 4, 27);
  selectedCategory: string | null = null;
  selectedService: string | null = null;

  statCards: StatCardItem[] = [
    {
      title: 'Total Balance',
      amount: '$632.000',
      change: '+1,29%',
      isPositive: true,
      iconBg: '#FDEBD0',
      iconColor: '#E67E22',
      iconType: 'balance'
    },
    {
      title: 'Total Income',
      amount: '$592.000',
      change: '+1,29%',
      isPositive: false,
      iconBg: '#EBDEF0',
      iconColor: '#7D3C98',
      iconType: 'income'
    },
    {
      title: 'Total Savings',
      amount: '$354.000',
      change: '+1,29%',
      isPositive: true,
      iconBg: '#D4EFDF',
      iconColor: '#27AE60',
      iconType: 'savings'
    },
    {
      title: 'Total Expenses',
      amount: '$238.000',
      change: '+1,29%',
      isPositive: false,
      iconBg: '#FADBD8',
      iconColor: '#E74C3C',
      iconType: 'expenses'
    }
  ];

  categories: SelectOption[] = [
    { label: 'All Categories', value: 'all' },
    { label: 'Income', value: 'income' },
    { label: 'Expenses', value: 'expenses' },
    { label: 'Savings', value: 'savings' }
  ];

  services: SelectOption[] = [
    { label: 'All Services', value: 'all' },
    { label: 'Service 1', value: 'Service 1' },
    { label: 'Service 2', value: 'Service 2' },
    { label: 'Service 3', value: 'Service 3' },
    { label: 'Service 4', value: 'Service 4' }
  ];

  private allTransactions: TransactionItem[] = [
    {
      id: 1,
      name: 'Kumar Gaurav',
      date: '27 May 2024',
      amount: 640.0,
      category: 'income',
      service: 'Service 1',
      status: 'In Progress',
      avatarBg: '#E4DDFC'
    },
    {
      id: 2,
      name: 'Rahul Kamble',
      date: '26 May 2024',
      amount: 1240.5,
      category: 'savings',
      service: 'Service 2',
      status: 'Completed',
      avatarBg: '#D4EFDF'
    },
    {
      id: 3,
      name: 'Pradeep Giriraj',
      date: '25 May 2024',
      amount: 320.0,
      category: 'expenses',
      service: 'Service 3',
      status: 'Pending',
      avatarBg: '#FDEBD0'
    }
  ];

  filteredTransactions: TransactionItem[] = [...this.allTransactions];
  incomeSeries = [39500, 31200, 34100, 32300, 43400, 30500, 48800, 29800];
  outcomeSeries = [30000, 36800, 26500, 46800, 34100, 24100, 36200, 33200];
  donutSeries = [28, 12, 8, 52];

  ngOnChanges(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    const query = this.globalSearch.trim().toLowerCase();

    this.filteredTransactions = this.allTransactions.filter(tx => {
      const matchesSearch =
        !query ||
        tx.name.toLowerCase().includes(query) ||
        tx.status.toLowerCase().includes(query);

      const matchesCategory =
        !this.selectedCategory ||
        this.selectedCategory === 'all' ||
        tx.category === this.selectedCategory;

      const matchesService =
        !this.selectedService ||
        this.selectedService === 'all' ||
        tx.service === this.selectedService;

      return matchesSearch && matchesCategory && matchesService;
    });
  }
}