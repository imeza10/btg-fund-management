import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Transaction } from '@core/models';
import { CopCurrencyPipe } from '@shared/pipes';

@Component({
  selector: 'app-transaction-item',
  standalone: true,
  imports: [CommonModule, CopCurrencyPipe],
  templateUrl: './transaction-item.component.html',
})
export class TransactionItemComponent {
  @Input({ required: true }) transaction!: Transaction;
}
