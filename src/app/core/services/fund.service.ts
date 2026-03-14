import { Injectable, signal, computed } from '@angular/core';
import { Fund } from '../models';

const MOCK_FUNDS: Fund[] = [
  { id: '1', name: 'FPV_BTG_PACTUAL_RECAUDADORA', minAmount: 75000, category: 'FPV' },
  { id: '2', name: 'FPV_BTG_PACTUAL_ECOPETROL', minAmount: 125000, category: 'FPV' },
  { id: '3', name: 'DEUDAPRIVADA', minAmount: 50000, category: 'FIC' },
  { id: '4', name: 'FDO-ACCIONES', minAmount: 250000, category: 'FIC' },
  { id: '5', name: 'FPV_BTG_PACTUAL_DINAMICA', minAmount: 100000, category: 'FPV' },
];

@Injectable({ providedIn: 'root' })
export class FundService {
  private fundsSignal = signal<Fund[]>(MOCK_FUNDS);
  private subscribedFundIdsSignal = signal<Set<string>>(new Set());

  funds = this.fundsSignal.asReadonly();
  subscribedFundIds = computed(() => Array.from(this.subscribedFundIdsSignal()));

  getFundById(id: string): Fund | undefined {
    return this.fundsSignal().find(fund => fund.id === id);
  }

  isSubscribed(fundId: string): boolean {
    return this.subscribedFundIdsSignal().has(fundId);
  }

  subscribe(fundId: string): void {
    const updated = new Set(this.subscribedFundIdsSignal());
    updated.add(fundId);
    this.subscribedFundIdsSignal.set(updated);
  }

  unsubscribe(fundId: string): void {
    const updated = new Set(this.subscribedFundIdsSignal());
    updated.delete(fundId);
    this.subscribedFundIdsSignal.set(updated);
  }
}
