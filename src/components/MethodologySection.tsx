import { Calculator, Cpu } from 'lucide-react';

const FORMULAS: Array<{ title: string; formula: string; note: string }> = [
  {
    title: 'Снижение выбросов',
    formula: 'ΔV = 95 · (1 − (1 − I / I_max)^1.6)',
    note: 'I — инвестиции (0–500 тыс. руб.), I_max = 500 тыс. руб. Степень 1,6 делает отдачу убывающей: первые вложения снижают выбросы быстрее последующих. Результат ограничен 95 %.',
  },
  {
    title: 'Годовая экономия на эконалогах',
    formula: 'S = N · ΔV / 100',
    note: 'N — базовая годовая сумма эконалогов и штрафов предприятия (тыс. руб./год); экономия пропорциональна доле снижения выбросов.',
  },
  {
    title: 'Срок окупаемости',
    formula: 'T = I / S (лет)',
    note: 'Инвестиции, делённые на годовую экономию. При I = 0 экономия равна нулю — показатель не рассчитывается (прочерк).',
  },
  {
    title: 'Индекс экологической безопасности',
    formula: 'E = 30 + 70 · ΔV / 100',
    note: 'Шкала 0–100: 30 — базовый уровень без очистных сооружений, 100 — максимум при ΔV = 95 %.',
  },
  {
    title: 'Радиус зоны загрязнения',
    formula: 'R = R₀ · (1 − ΔV / 100)',
    note: 'R₀ — исходный радиус зоны вокруг предприятия (км); при снижении выбросов зона пропорционально сжимается.',
  },
  {
    title: 'Цвет зоны загрязнения',
    formula: 'ΔV < 5 % → красный · < 25 % → оранжевый · < 50 % → жёлтый · < 75 % → салатовый · ≥ 75 % → зелёный',
    note: 'Пороговая функция перекрашивает круг на карте по уровню снижения выбросов.',
  },
  {
    title: 'График на 5 лет',
    formula: 'Затраты(y) = I · Экономия(y) = S · y · Чистый эффект(y) = S · y − I',
    note: 'Затраты считаются единовременными, экономия накапливается линейно; точка пересечения линий — момент окупаемости.',
  },
];

const TECH: Array<{ group: string; items: string[] }> = [
  {
    group: 'Основа приложения',
    items: [
      'React 18 — построение интерфейса',
      'TypeScript — типизация кода',
      'Vite — сборка и dev-сервер',
      'JSX + хуки (useState, useEffect, useMemo, useRef)',
    ],
  },
  {
    group: 'Оформление',
    items: [
      'Tailwind CSS — стилизация, адаптивная вёрстка',
      'Кастомная палитра (зелёная «eco», серая «graphite»)',
      'Шрифт Manrope (Google Fonts)',
      'Lucide React — иконки',
    ],
  },
  {
    group: 'Карта',
    items: [
      'Leaflet 1.9 — интерактивная карта (напрямую, через useEffect)',
      'Тайлы OpenStreetMap',
      'L.circle — зоны загрязнения, L.marker с divIcon — подписи заводов и пунктов',
    ],
  },
  {
    group: 'Графики и данные',
    items: [
      'Recharts 3 — линейный график на 5 лет',
      'Модульная структура: данные, формулы и компоненты разделены',
      'Псевдоним @/ — короткие импорты',
    ],
  },
];

export default function MethodologySection() {
  return (
    <section id="methodology" className="scroll-mt-6 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wider text-eco-600">Для жюри и защиты проекта</p>
          <h2 className="mt-2 text-3xl font-extrabold text-graphite-900 md:text-4xl">
            Методика расчёта и использованные технологии
          </h2>
          <p className="mt-3 text-graphite-600">
            Все формулы, по которым работает калькулятор, и полный список программных
            инструментов, на которых построен сайт.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Формулы */}
          <div className="rounded-3xl border border-graphite-100 bg-graphite-50/60 p-6 md:p-8">
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-graphite-900">
              <Calculator className="h-5 w-5 text-eco-600" />
              Формулы калькулятора
            </h3>
            <ul className="mt-5 space-y-5">
              {FORMULAS.map((f) => (
                <li key={f.title} className="rounded-2xl border border-graphite-100 bg-white p-4 shadow-card">
                  <p className="text-sm font-bold text-graphite-900">{f.title}</p>
                  <p className="mt-2 overflow-x-auto rounded-lg bg-eco-50 px-3 py-2 font-mono text-[13px] font-semibold leading-relaxed text-eco-900">
                    {f.formula}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-graphite-500">{f.note}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Технологии */}
          <div className="rounded-3xl border border-graphite-100 bg-graphite-50/60 p-6 md:p-8">
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-graphite-900">
              <Cpu className="h-5 w-5 text-eco-600" />
              Библиотеки и инструменты
            </h3>
            <div className="mt-5 space-y-5">
              {TECH.map((t) => (
                <div key={t.group} className="rounded-2xl border border-graphite-100 bg-white p-4 shadow-card">
                  <p className="text-sm font-bold text-graphite-900">{t.group}</p>
                  <ul className="mt-2 space-y-1.5">
                    {t.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-graphite-600">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-eco-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-graphite-400">
              Формулы — учебная модель для демонстрации подхода. При наличии официальной
              методики расчёта окупаемости природоохранных затрат значения могут быть
              заменены на нормативные.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
