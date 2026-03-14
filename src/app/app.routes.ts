import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'funds',
    pathMatch: 'full',
  },
  {
    path: 'funds',
    loadComponent: () =>
      import('./features/funds/funds-list.component').then((m) => m.FundsListComponent),
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./features/transactions/transaction-history.component').then(
        (m) => m.TransactionHistoryComponent
      ),
  },
  {
    path: '**',
    redirectTo: 'funds',
  },
];
