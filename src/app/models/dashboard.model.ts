export interface StatCardItem {
  title: string;
  amount: string;
  change: string;
  isPositive: boolean;
  iconBg: string;
  iconColor: string;
  iconType: 'balance' | 'income' | 'savings' | 'expenses';
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface TransactionItem {
  id: number;
  name: string;
  date: string;
  amount: number;
  category: string;
  service: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  avatarBg: string;
}