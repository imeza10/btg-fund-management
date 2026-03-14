import { Injectable, signal } from '@angular/core';
import { User } from '../models';

const INITIAL_BALANCE = 500000;

@Injectable({ providedIn: 'root' })
export class UserService {
  private userSignal = signal<User>({ id: '1', balance: INITIAL_BALANCE });

  user = this.userSignal.asReadonly();
  balance = () => this.userSignal().balance;

  deductBalance(amount: number): void {
    const currentUser = this.userSignal();
    this.userSignal.set({ ...currentUser, balance: currentUser.balance - amount });
  }

  addBalance(amount: number): void {
    const currentUser = this.userSignal();
    this.userSignal.set({ ...currentUser, balance: currentUser.balance + amount });
  }

  hasEnoughBalance(amount: number): boolean {
    return this.userSignal().balance >= amount;
  }
}
