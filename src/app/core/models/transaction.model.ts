export type TransactionType = 'subscription' | 'cancellation';
export type NotificationMethod = 'email' | 'sms';

export interface Transaction {
  id: string;
  fundId: string;
  fundName: string;
  type: TransactionType;
  amount: number;
  notificationMethod?: NotificationMethod;
  timestamp: Date;
}
