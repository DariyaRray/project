import { Download, Play, Recycle, Globe2, Sprout } from 'lucide-react';

const GAMES = [
  {
    icon: Recycle,
    level: 'Базовый уровень',
    title: 'Сортировка мусора',
    description:
      'Знакомство с раздельным сбором отходов: игрок учится сортировать мусор по фракциям — бумага, пластик, стекло, органика. Короткие раунды, подсказки и весёлые комментарии делают первое погружение в экологию лёгким и увлекательным.',
    features: ['Сортировка отходов по 6 фракциям', 'Подсказки и обучающие карточки', 'Идеально для 5–7 классов'],
    accent: 'bg-eco-100 text-eco-700', url: 'https://darya0202.itch.io/evolve'
  },
  {
    icon: Globe2,
    level: 'Продвинутый уровень',
    title: 'Управление ресурсами',
    description:
      'Игрок управляет небольшим городом: распределяет воду, энергию и отходы, следит за индексом состояния мира. Каждое решение влияет на экологию, бюджет и настроение жителей — учимся балансировать развитие и природу.',
    features: ['Индекс состояния мира в реальном времени', 'Баланс бюджета, энергии и экологии', 'Идеально для 7–9 классов'],
    accent: 'bg-amber-100 text-amber-700', url: 'https://darya0202.itch.io/ecoforpc0202'
  },
  {
    icon: Sprout,
    level: 'Экспертный уровень',
    title: 'Симуляция эко-мира',
    description:
      'Полная стратегическая симуляция развития региона: промышленность, транспорт, леса и население связаны множеством зависимостей. Задача — построить устойчивый эко-мир, который десятилетиями сохраняет баланс человека и природы.',
    features: ['Полная модель экосистемы региона', 'Долгосрочные сценарии развития', 'Идеально для 9–11 классов и олимпиад'],
    accent: 'bg-graphite-100 text-graphite-800',
  }, accent: 'bg-graphite-100 text-graphite-800',
    url: '/games/ecobyte/index.html',
];

export default function GamesSection() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {GAMES.map((game) => (
        <article
          key={game.title}
          className="group flex flex-col rounded-3xl border border-graphite-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
        >
          <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${game.accent}`}>
            <game.icon className="h-7 w-7" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-eco-600">{game.level}</p>
          <h3 className="mt-1 text-xl font-extrabold text-graphite-900">{game.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-graphite-600">{game.description}</p>
          <ul className="mt-4 flex-1 space-y-2">
            {game.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-graphite-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-eco-500" />
                {f}
              </li>
            ))}
          </ul>
          <button
            type="button"
             onClick={() => game.url && window.open(game.url, '_blank')}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-eco-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-eco-800 focus:outline-none focus:ring-2 focus:ring-eco-300"
          >
            <Play className="h-4 w-4" />
            Запустить
            <Download className="h-4 w-4 opacity-60" />
          </button>
        </article>
      ))}
    </div>
  );
}
