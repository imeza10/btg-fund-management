import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Fund, NotificationMethod } from '@core/models';
import { CopCurrencyPipe } from '@shared/pipes';

interface SubscriptionFormData {
  amount: number;
  notificationMethod: NotificationMethod;
}

@Component({
  selector: 'app-subscription-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CopCurrencyPipe],
  templateUrl: './subscription-form.component.html',
})
export class SubscriptionFormComponent {
  @Input({ required: true }) fund!: Fund;
  @Input({ required: true }) currentBalance!: number;
  @Input() isLoading = false;
  
  @Output() onSubmit$ = new EventEmitter<SubscriptionFormData>();
  @Output() onCancel = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      amount: [null, [Validators.required, Validators.min(0)]],
      notificationMethod: ['email', Validators.required],
    });
  }

  ngOnInit(): void {
    this.form.get('amount')?.setValidators([
      Validators.required,
      Validators.min(this.fund.minAmount),
      Validators.max(this.currentBalance),
    ]);
    this.form.get('amount')?.updateValueAndValidity();
  }

  onAmountFocus(): void {
    const amountControl = this.form.get('amount');
    if (amountControl?.value === 0) {
      amountControl.setValue(null);
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.onSubmit$.emit(this.form.value);
    }
  }

  @HostListener('document:keydown.escape', ['$event'])
  handleEscape(event: KeyboardEvent): void {
    event.preventDefault();
    this.onCancel.emit();
  }
}
