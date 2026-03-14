import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService, UserService } from '@core/services';
import { TransactionItemComponent } from './components';
import { CopCurrencyPipe } from '@shared/pipes';

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [CommonModule, TransactionItemComponent, CopCurrencyPipe],
  templateUrl: './transaction-history.component.html',
})
export class TransactionHistoryComponent {
  transactionService = inject(TransactionService);
  userService = inject(UserService);
}
