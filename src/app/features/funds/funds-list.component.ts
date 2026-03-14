import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Fund, NotificationMethod } from '@core/models';
import { FundService, UserService, TransactionService } from '@core/services';
import { FundCardComponent, SubscriptionFormComponent } from './components';
import { AlertComponent, LoadingSpinnerComponent, ConfirmModalComponent } from '@shared/components';
import { CopCurrencyPipe } from '@shared/pipes';

@Component({
  selector: 'app-funds-list',
  standalone: true,
  imports: [
    CommonModule,
    FundCardComponent,
    SubscriptionFormComponent,
    AlertComponent,
    LoadingSpinnerComponent,
    ConfirmModalComponent,
    CopCurrencyPipe,
  ],
  templateUrl: './funds-list.component.html',
})
export class FundsListComponent {
  fundService = inject(FundService);
  userService = inject(UserService);
  private transactionService = inject(TransactionService);

  selectedFund = signal<Fund | null>(null);
  fundToCancel = signal<Fund | null>(null);
  isLoading = signal(false);
  isSubmitting = signal(false);
  alertMessage = signal('');
  alertType = signal<'error' | 'success' | 'warning' | 'info'>('info');
  confirmModalVisible = signal(false);
  confirmModalTitle = signal('');
  confirmModalMessage = signal('');

  openSubscriptionForm(fund: Fund): void {
    this.selectedFund.set(fund);
    this.clearAlert();
  }

  closeSubscriptionForm(): void {
    this.selectedFund.set(null);
  }

  handleSubscription(data: { amount: number; notificationMethod: NotificationMethod }): void {
    const fund = this.selectedFund();
    if (!fund) return;

    if (!this.userService.hasEnoughBalance(data.amount)) {
      this.showAlert('Insufficient balance for this subscription', 'error');
      return;
    }

    this.isSubmitting.set(true);
    this.transactionService.subscribe(fund.id, data.amount, data.notificationMethod).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.closeSubscriptionForm();
        this.showAlert(`Successfully subscribed to ${fund.name}`, 'success');
      },
      error: (err: Error) => {
        this.isSubmitting.set(false);
        this.showAlert(err.message || 'Subscription failed', 'error');
      },
    });
  }

  cancelSubscription(fund: Fund): void {
    this.fundToCancel.set(fund);
    this.confirmModalTitle.set('Cancel Subscription');
    this.confirmModalMessage.set(`Are you sure you want to cancel your subscription to ${fund.name}? Your funds will be returned to your balance.`);
    this.confirmModalVisible.set(true);
  }

  confirmCancellation(): void {
    const fund = this.fundToCancel();
    if (!fund) return;

    this.closeConfirmModal();
    this.isLoading.set(true);
    this.transactionService.cancel(fund.id).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.showAlert(`Successfully cancelled subscription to ${fund.name}`, 'success');
      },
      error: (err: Error) => {
        this.isLoading.set(false);
        this.showAlert(err.message || 'Cancellation failed', 'error');
      },
    });
  }

  closeConfirmModal(): void {
    this.confirmModalVisible.set(false);
    this.fundToCancel.set(null);
  }

  private showAlert(message: string, type: 'error' | 'success' | 'warning' | 'info'): void {
    this.alertMessage.set(message);
    this.alertType.set(type);
    setTimeout(() => this.clearAlert(), 5000);
  }

  private clearAlert(): void {
    this.alertMessage.set('');
  }
}
