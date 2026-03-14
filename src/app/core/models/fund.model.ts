export type FundCategory = 'FPV' | 'FIC';

export interface Fund {
  id: string;
  name: string;
  minAmount: number;
  category: FundCategory;
}
