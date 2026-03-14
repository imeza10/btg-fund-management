import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Fund } from '@core/models';
import { CopCurrencyPipe } from '@shared/pipes';

@Component({
  selector: 'app-fund-card',
  standalone: true,
  imports: [CommonModule, CopCurrencyPipe],
  templateUrl: './fund-card.component.html',
})
export class FundCardComponent {
  @Input({ required: true }) fund!: Fund;
  @Input() isSubscribed = false;
  @Input() canSubscribe = false;
  
  @Output() onSubscribe = new EventEmitter<void>();
  @Output() onCancel = new EventEmitter<void>();
}
