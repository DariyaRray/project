import { useMemo } from 'react';
import { Leaf, ShieldCheck, Clock3, TrendingDown } from 'lucide-react';
import ProjectionChart from '@/components/ProjectionChart';
import type { Factory } from '@/data/factories';
import { MAX_INVESTMENT } from '@/data/factories';
import { computeMetrics, zoneColor } from '@/lib/calc';

interface CalculatorPanelProps {
  factories: Factory[];
  selectedId: string;
  onSelect: (id: string) => void;
  investments: Record<string, number>;
  onInvestmentChange: (id: string, value: number) => void;
}

export default function CalculatorPanel({
  factories,
  selectedId,
  onSelect,
  investments,
  onInvestmentChange,
}: CalculatorPanelProps) {
  const selected = factories.find((f) => f.id === selectedId) ?? factories[0];
  const investment = investments[selected.id] ?? 0;
  const metrics = useMemo(() => computeMetrics(selected, investment), [selected, investment]);
  const zone = zoneColor(metrics.emissionReduction);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <label htmlFor="factory-select" className="mb-2 block text-sm font-semibold text-graphite-800">
          Промышленный объект
        </label>
        <select
          id="factory-select"
          value={selected.id}
          onChange={(e) => onSelect(e.target.value)}
          className="w-full rounded-xl border border-graphite-200 bg-white px-4 py-3 text-graphite-900 shadow-sm outline-none transition focus:border-eco-500 focus:ring-2 focus:ring-eco-200"
        >
          {factories.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
        <p className="mt-2 text-sm text-graphite-500">{selected.description}</p>
      </div>

      <div className="rounded-2xl border border-graphite-100 bg-graphite-50 p-5">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <label htmlFor="invest-slider" className="text-sm font-semibold text-graphite-800">
            Инвестиции в очистные сооружения
          </label>
          <span className="rounded-lg bg-eco-700 px-3 py-1 text-sm font-bold text-white">
            {investment} тыс. руб.
          </span>
        </div>
        <input
          id="invest-slider"
          type="range"
          min={0}
          max={MAX_INVESTMENT}
          step={5}
          value={investment}
          onChange={(e) => onInvestmentChange(selected.id, Number(e.target.value))}
          className="w-full cursor-pointer accent-eco-600"
        />
        <div className="mt-1 flex justify-between text-xs text-graphite-400">
          <span>0 тыс. руб.</span>
          <span>{MAX_INVESTMENT} тыс. руб.</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Metric
          icon={<TrendingDown className="h-5 w-5" />}
          label="Снижение выбросов"
          value={`${metrics.emissionReduction.toFixed(1)} %`}
          color={zone}
        />
        <Metric
          icon={<Clock3 className="h-5 w-5" />}
          label="Срок окупаемости"
          value={metrics.paybackYears === null ? '—' : `${metrics.paybackYears.toFixed(1)} лет`}
          color="#1b654d"
        />
        <Metric
          icon={<ShieldCheck className="h-5 w-5" />}
          label="Индекс экобезопасности"
          value={metrics.ecoIndex.toFixed(0)}
          color={zone}
          suffix="/ 100"
        />
      </div>

      <div className="rounded-2xl border border-graphite-100 bg-white p-4 shadow-card">
        <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-graphite-800">
          <Leaf className="h-4 w-4 text-eco-600" />
          Прогноз затрат и экологического эффекта на 5 лет
        </h4>
        <ProjectionChart factory={selected} investment={investment} />
      </div>

      <p className="text-xs leading-relaxed text-graphite-400">
        Модель расчёта: эффективность вложений убывает по мере насыщения — первые вложения
        снижают выбросы быстрее, чем последующие. Экономия складывается из снижения
        эконалогов и штрафов пропорционально уменьшению выбросов.
      </p>
    </div>
  );
}

function Metric({
  icon,
  label,
  value,
  color,
  suffix,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
  suffix?: string;
}) {
  return (
    <div className="rounded-2xl border border-graphite-100 bg-white p-4 shadow-card">
      <div className="flex items-center gap-2" style={{ color }}>
        {icon}
        <span className="text-xs font-semibold leading-tight">{label}</span>
      </div>
      <p className="mt-2 text-2xl font-extrabold text-graphite-900">
        {value}
        {suffix && <span className="text-sm font-semibold text-graphite-400">{suffix}</span>}
      </p>
    </div>
  );
}
