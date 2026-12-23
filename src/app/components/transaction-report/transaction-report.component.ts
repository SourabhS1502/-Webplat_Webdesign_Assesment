import { Component, Input } from '@angular/core';
import { TransactionItem } from '../../models/dashboard.model';

@Component({
  selector: 'app-transaction-report',
  templateUrl: './transaction-report.component.html',
  styleUrls: ['./transaction-report.component.scss']
})
export class TransactionReportComponent {
 @Input() transactions: TransactionItem[] = [];
}
