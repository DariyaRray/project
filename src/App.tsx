import { useState } from 'react';
import { Gamepad2, Leaf, MapPin, MapPinned, ArrowDown, Recycle, Factory as FactoryIcon } from 'lucide-react';
import MapView, { type MapMode } from '@/components/MapView';
import CalculatorPanel from '@/components/CalculatorPanel';
import GamesSection from '@/components/GamesSection';
import MethodologySection from '@/components/MethodologySection';
import { FACTORIES } from '@/data/factories';
import type { WasteType } from '@/data/collectionPoints';
import { COLLECTION_POINTS, WASTE_TYPES } from '@/data/collectionPoints';
import { clampInvestment, type Investments } from '@/lib/investments';

const ALL_TYPES = Object.keys(WASTE_TYPES) as WasteType[];

export default function App() {
  const [selectedId, setSelectedId] = useState(FACTORIES[0].id);
  const [investments, setInvestments] = useState<Investments>(() =>
    Object.fromEntries(FACTORIES.map((f, i) => [f.id, i < 2 ? [150, 80][i] : 0])),
  );
  const [mapMode, setMapMode] = useState<MapMode>('pollution');
  const [visibleTypes, setVisibleTypes] = useState<Set<WasteType>>(new Set(ALL_TYPES));
  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);

  const selectedPoint = COLLECTION_POINTS.find((p) => p.id === selectedPointId) ?? null;

  const handleInvestmentChange = (id: string, value: number) =>
    setInvestments((prev) => ({ ...prev, [id]: clampInvestment(value) }));

  const toggleType = (type: WasteType) =>
    setVisibleTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-white font-sans text-graphite-900">
      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-br from-eco-950 via-eco-900 to-eco-800 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, #57b78e 0, transparent 40%), radial-gradient(circle at 80% 70%, #2f9c74 0, transparent 45%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-eco-200">
            <Leaf className="h-4 w-4" />
            Школьный научный проект · Экология и информатика
          </div>
          <h1 className="mt-6 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl md:leading-tight">
            Программно-игровой комплекс для экологического просвещения и оценки природоохранных затрат
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-eco-100 md:text-lg">
            Интерактивная карта зон загрязнения и пунктов сбора отходов, калькулятор инвестиций
            в очистные сооружения и линейка обучающих игр — всё, чтобы экология стала понятной,
            измеримой и интересной.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => scrollTo('map-calc')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-eco-900 shadow-lg transition hover:bg-eco-50"
            >
              <MapPin className="h-4 w-4" />
              Перейти к карте и калькулятору
            </button>
            <button
              type="button"
              onClick={() => scrollTo('games')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              <Gamepad2 className="h-4 w-4" />
              Попробовать игры
            </button>
          </div>
          <ArrowDown className="mt-12 h-5 w-5 animate-bounce text-eco-300" />
        </div>
      </header>

      <main>
        {/* Map + calculator */}
        <section id="map-calc" className="mx-auto max-w-7xl scroll-mt-6 px-6 py-16 md:py-24">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wider text-eco-600">Интерактивная модель</p>
            <h2 className="mt-2 text-3xl font-extrabold text-graphite-900 md:text-4xl">
              Карта загрязнения и пунктов сбора отходов
            </h2>
            <p className="mt-3 text-graphite-600">
              Выберите, что хотите посмотреть: зоны загрязнения вокруг промышленных объектов
              с калькулятором инвестиций — или пункты приёма вторсырья в Минске.
            </p>
          </div>

          {/* Переключатель режима */}
          <div className="mb-6 inline-flex rounded-2xl border border-graphite-200 bg-graphite-50 p-1.5">
            <ModeButton
              active={mapMode === 'pollution'}
              onClick={() => setMapMode('pollution')}
              icon={<FactoryIcon className="h-4 w-4" />}
              label="Карта загрязнения"
            />
            <ModeButton
              active={mapMode === 'collection'}
              onClick={() => setMapMode('collection')}
              icon={<Recycle className="h-4 w-4" />}
              label="Пункты сбора отходов"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <div className="overflow-hidden rounded-3xl border border-graphite-100 shadow-card">
                <div className="h-[420px] w-full sm:h-[560px]">
                  <MapView
                    mode={mapMode}
                    factories={FACTORIES}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                    investments={investments}
                    visibleTypes={visibleTypes}
                    points={COLLECTION_POINTS}
                    onPointSelect={(p) => setSelectedPointId(p.id)}
                  />
                </div>
                {/* Легенда */}
                <div className="border-t border-graphite-100 bg-graphite-50 px-4 py-3 text-xs text-graphite-600">
                  {mapMode === 'pollution' ? (
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-semibold text-graphite-800">Зона загрязнения:</span>
                      {[
                        ['#dc2626', 'высокий уровень'],
                        ['#d9a406', 'средний'],
                        ['#15803d', 'низкий'],
                      ].map(([color, label]) => (
                        <span key={label} className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
                          {label}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-semibold text-graphite-800">Тип отходов:</span>
                      {ALL_TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => toggleType(t)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                            visibleTypes.has(t)
                              ? 'bg-white text-graphite-800 shadow-sm ring-1 ring-graphite-200'
                              : 'text-graphite-400 opacity-50'
                          }`}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ background: WASTE_TYPES[t].color }}
                          />
                          {WASTE_TYPES[t].label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Информация о выбранном пункте сбора */}
              {mapMode === 'collection' && selectedPoint && (
                <div className="mt-4 rounded-2xl border border-eco-200 bg-eco-50 p-5">
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 h-3 w-3 shrink-0 rounded-full"
                      style={{ background: WASTE_TYPES[selectedPoint.type].color }}
                    />
                    <div>
                      <p className="font-bold text-graphite-900">{selectedPoint.name}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-sm text-graphite-600">
                        <MapPinned className="h-3.5 w-3.5" />
                        {selectedPoint.address}
                      </p>
                      <p className="mt-1 text-sm text-graphite-600">
                        Принимают: {selectedPoint.accepts}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {mapMode === 'pollution' ? (
              <CalculatorPanel
                factories={FACTORIES}
                selectedId={selectedId}
                onSelect={setSelectedId}
                investments={investments}
                onInvestmentChange={handleInvestmentChange}
              />
            ) : (
              <CollectionInfoPanel
                selectedPoint={selectedPoint}
                visibleTypes={visibleTypes}
                onToggleType={toggleType}
                onSelectPoint={(id) => setSelectedPointId(id)}
              />
            )}
          </div>
        </section>

        {/* Games */}
        <section id="games" className="scroll-mt-6 bg-eco-50/60 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-wider text-eco-600">Обучение через игру</p>
              <h2 className="mt-2 text-3xl font-extrabold text-graphite-900 md:text-4xl">Обучающие видеоигры</h2>
              <p className="mt-3 text-graphite-600">
                Три уровня погружения в экологию — от первой сортировки мусора до полноценной
                симуляции развития региона. Игры работают в браузере и доступны для скачивания.
              </p>
            </div>
            <GamesSection />
          </div>
        </section>

        <MethodologySection />
      </main>

      <footer className="bg-eco-950 py-10 text-center text-sm text-eco-200">
        <p className="font-semibold">Программно-игровой комплекс «Эко-Мир»</p>
        <p className="mt-1 text-eco-300/70">
          Школьный научный проект по экологии и информатике · Данные карты © участники OpenStreetMap
        </p>
      </footer>
    </div>
  );
}

function ModeButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
        active ? 'bg-eco-700 text-white shadow-sm' : 'text-graphite-600 hover:text-graphite-900'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function CollectionInfoPanel({
  selectedPoint,
  visibleTypes,
  onToggleType,
  onSelectPoint,
}: {
  selectedPoint: (typeof COLLECTION_POINTS)[number] | null;
  visibleTypes: Set<WasteType>;
  onToggleType: (t: WasteType) => void;
  onSelectPoint: (id: string) => void;
}) {
  const filtered = COLLECTION_POINTS.filter((p) => visibleTypes.has(p.type));

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-3xl border border-graphite-100 bg-white p-6 shadow-card">
        <h3 className="flex items-center gap-2 text-lg font-extrabold text-graphite-900">
          <Recycle className="h-5 w-5 text-eco-600" />
          Пункты приёма вторсырья
        </h3>
        <p className="mt-2 text-sm text-graphite-600">
          Всего на карте {filtered.length} пунктов. Нажмите на фильтр, чтобы показать
          только нужный тип отходов, или на пункт в списке — карта покажет его положение.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {ALL_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onToggleType(t)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                visibleTypes.has(t)
                  ? 'border-eco-300 bg-eco-50 text-eco-800'
                  : 'border-graphite-200 text-graphite-400 opacity-60'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: WASTE_TYPES[t].color }} />
              {WASTE_TYPES[t].label}
            </button>
          ))}
        </div>

        <ul className="mt-4 max-h-[340px] space-y-2 overflow-y-auto pr-1">
          {filtered.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => onSelectPoint(p.id)}
                className={`w-full rounded-xl border p-3 text-left transition ${
                  selectedPoint?.id === p.id
                    ? 'border-eco-400 bg-eco-50'
                    : 'border-graphite-100 bg-white hover:border-eco-200 hover:bg-eco-50/50'
                }`}
              >
                <p className="text-sm font-bold text-graphite-900">{p.name}</p>
                <p className="text-xs text-graphite-500">{p.address}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-graphite-50 px-2 py-0.5 text-[11px] font-semibold text-graphite-600">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: WASTE_TYPES[p.type].color }} />
                  {WASTE_TYPES[p.type].label} · {p.accepts}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {selectedPoint && (
        <div className="rounded-2xl border border-eco-200 bg-eco-50 p-5">
          <div className="flex items-start gap-3">
            <span
              className="mt-0.5 h-3 w-3 shrink-0 rounded-full"
              style={{ background: WASTE_TYPES[selectedPoint.type].color }}
            />
            <div>
              <p className="font-bold text-graphite-900">{selectedPoint.name}</p>
              <p className="mt-0.5 flex items-center gap-1 text-sm text-graphite-600">
                <MapPinned className="h-3.5 w-3.5" />
                {selectedPoint.address}
              </p>
              <p className="mt-1 text-sm text-graphite-600">Принимают: {selectedPoint.accepts}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
