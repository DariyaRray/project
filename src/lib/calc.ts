import type { Factory } from '@/data/factories';
import { MAX_INVESTMENT } from '@/data/factories';

export interface EcoMetrics {
  /** доля снижения выбросов, % */
  emissionReduction: number;
  /** срок окупаемости инвестиций, лет */
  paybackYears: number | null;
  /** индекс экологической безопасности, 0–100 */
  ecoIndex: number;
  /** годовая экономия на эконалогах и штрафах, тыс. руб. */
  annualSavings: number;
}

export function computeMetrics(factory: Factory, investment: number): EcoMetrics {
  const share = investment / MAX_INVESTMENT;
  // эффективность вложений падает: первые вложения дают больший эффект
  const emissionReduction = Math.min(95, 95 * (1 - Math.pow(1 - share, 1.6)));

  const annualSavings = (factory.baseEcoTax * emissionReduction) / 100;
  const paybackYears = annualSavings > 0 ? investment / annualSavings : null;
  const ecoIndex = 30 + 70 * (emissionReduction / 100);

  return { emissionReduction, paybackYears, ecoIndex, annualSavings };
}

/** Радиус зоны загрязнения в км */
export function pollutionRadius(factory: Factory, metrics: EcoMetrics): number {
  return factory.baseRadius * (1 - metrics.emissionReduction / 100);
}

/** Цвет зоны: от красного (0%) к зелёному (95%+) */
export function zoneColor(emissionReduction: number): string {
  if (emissionReduction < 5) return '#dc2626';
  if (emissionReduction < 25) return '#ea580c';
  if (emissionReduction < 50) return '#d9a406';
  if (emissionReduction < 75) return '#65a30d';
  return '#15803d';
}

/** Данные для графика на 5 лет вперёд */
export function projectionData(
  factory: Factory,
  metrics: EcoMetrics,
  investment: number,
): Array<{ year: string; Затраты: number; Экономия: number; Чистый_эффект: number }> {
  const rows = [];
  for (let y = 1; y <= 5; y++) {
    const costs = Math.round(investment);
    const savings = Math.round(metrics.annualSavings * y);
    rows.push({
      year: `${y} год`,
      Затраты: costs,
      Экономия: savings,
      Чистый_эффект: savings - costs,
    });
  }
  return rows;
}
