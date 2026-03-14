import { Injectable, signal, inject } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Transaction, NotificationMethod } from '../models';
import { FundService, UserService } from '.';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private fundService = inject(FundService);
  private userService = inject(UserService);
  private transactionsSignal = signal<Transaction[]>([]);

  transactions = this.transactionsSignal.asReadonly();

  subscribe(fundId: string, amount: number, notificationMethod: NotificationMethod): Observable<Transaction> {
    const fund = this.fundService.getFundById(fundId);
    
    if (!fund) {
      throw new Error('Fund not found');
    }

    const transaction: Transaction = {
      id: crypto.randomUUID(),
      fundId,
      fundName: fund.name,
      type: 'subscription',
      amount,
      notificationMethod,
      timestamp: new Date(),
    };

    this.userService.deductBalance(amount);
    this.fundService.subscribe(fundId);
    this.transactionsSignal.update((txs: Transaction[]) => [transaction, ...txs]);

    return of(transaction).pipe(delay(800));
  }

  cancel(fundId: string): Observable<Transaction> {
    const fund = this.fundService.getFundById(fundId);
    
    if (!fund) {
      throw new Error('Fund not found');
    }

    const subscriptionTx = this.transactionsSignal()
      .filter((tx: Transaction) => tx.fundId === fundId && tx.type === 'subscription')
      .sort((a: Transaction, b: Transaction) => b.timestamp.getTime() - a.timestamp.getTime())[0];

    if (!subscriptionTx) {
      throw new Error('No subscription found');
    }

    const transaction: Transaction = {
      id: crypto.randomUUID(),
      fundId,
      fundName: fund.name,
      type: 'cancellation',
      amount: subscriptionTx.amount,
      timestamp: new Date(),
    };

    this.userService.addBalance(subscriptionTx.amount);
    this.fundService.unsubscribe(fundId);
    this.transactionsSignal.update((txs: Transaction[]) => [transaction, ...txs]);

    return of(transaction).pipe(delay(800));
  }

  getTransactionsByFundId(fundId: string): Transaction[] {
    return this.transactionsSignal().filter((tx: Transaction) => tx.fundId === fundId);
  }
}
