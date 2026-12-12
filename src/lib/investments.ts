import { MAX_INVESTMENT } from '@/data/factories';

export type Investments = Record<string, number>;

export function investmentById(investments: Investments, id: string): number {
  return investments[id] ?? 0;
}

export function clampInvestment(v: number): number {
  return Math.min(MAX_INVESTMENT, Math.max(0, Math.round(v)));
}
