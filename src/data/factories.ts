export interface Factory {
  id: string;
  name: string;
  short: string;
  description: string;
  coords: [number, number];
  baseRadius: number; // радиус зоны загрязнения без очистных сооружений (км)
  baseEmissions: number; // тыс. т CO2-экв. в год
  baseEcoTax: number; // тыс. руб. эконалогов и штрафов в год
}

export const CITY_CENTER: [number, number] = [53.9, 27.56];

export const FACTORIES: Factory[] = [
  {
    id: 'tec',
    name: 'Минская ТЭЦ-4',
    short: 'ТЭЦ-4',
    description: 'Теплоэлектроцентраль — основной источник выбросов CO₂ и оксидов азота',
    coords: [53.883, 27.538],
    baseRadius: 2.8,
    baseEmissions: 340,
    baseEcoTax: 148,
  },
  {
    id: 'mtz',
    name: 'Минский тракторный завод',
    short: 'МТЗ',
    description: 'Крупное машиностроительное производство — выбросы металлообработки и лакокрасочных участков',
    coords: [53.874, 27.62],
    baseRadius: 2.2,
    baseEmissions: 260,
    baseEcoTax: 112,
  },
  {
    id: 'maz',
    name: 'Минский автомобильный завод',
    short: 'МАЗ',
    description: 'Автомобильный завод — выбросы от литейного, гальванического и окрасочного производств',
    coords: [53.868, 27.692],
    baseRadius: 2.5,
    baseEmissions: 290,
    baseEcoTax: 126,
  },
  {
    id: 'tec2',
    name: 'Минская ТЭЦ-2',
    short: 'ТЭЦ-2',
    description: 'Теплоэлектроцентраль — сжигание газа и мазута, выбросы CO₂, NOₓ и SO₂',
    coords: [53.854, 27.652],
    baseRadius: 2.4,
    baseEmissions: 310,
    baseEcoTax: 138,
  },
  {
    id: 'tec3',
    name: 'Минская ТЭЦ-3',
    short: 'ТЭЦ-3',
    description: 'Теплоэлектроцентраль — выбросы от котельного хозяйства и энергетического топлива',
    coords: [53.925, 27.612],
    baseRadius: 2.2,
    baseEmissions: 275,
    baseEcoTax: 121,
  },
  {
    id: 'tec5',
    name: 'Минская ТЭЦ-5',
    short: 'ТЭЦ-5',
    description: 'Крупнейшая электростанция региона — источник оксидов азота и углерода',
    coords: [53.841, 27.48],
    baseRadius: 3,
    baseEmissions: 380,
    baseEcoTax: 165,
  },
  {
    id: 'mtw',
    name: 'Минский моторный завод',
    short: 'ММЗ',
    description: 'Производство двигателей — выбросы литейного, термического и окрасочного цехов',
    coords: [53.846, 27.595],
    baseRadius: 2,
    baseEmissions: 205,
    baseEcoTax: 92,
  },
  {
    id: 'mzma',
    name: 'Завод «МЗМА» (автомобильных агрегатов)',
    short: 'МЗМА',
    description: 'Производство автомобильных узлов — металлообработка, сварка и гальваника',
    coords: [53.915, 27.547],
    baseRadius: 1.8,
    baseEmissions: 165,
    baseEcoTax: 74,
  },
  {
    id: 'belshina',
    name: 'Шинный завод «Белшина» (площадка)',
    short: 'Белшина',
    description: 'Резиновое производство — выбросы сажи, серосодержащих соединений и ароматических углеводородов',
    coords: [53.855, 27.667],
    baseRadius: 2.3,
    baseEmissions: 245,
    baseEcoTax: 108,
  },
  {
    id: 'keramin',
    name: 'Завод «Керамин»',
    short: 'Керамин',
    description: 'Керамическое производство — пылевые выбросы, обжиг и глазуровочные линии',
    coords: [53.878, 27.556],
    baseRadius: 1.9,
    baseEmissions: 175,
    baseEcoTax: 78,
  },
  {
    id: 'zhd',
    name: 'Минский тепловозо-вагонный завод',
    short: 'МТЗ-В',
    description: 'Ремонт подвижного состава — сварка, покраска, выбросы растворителей и аэрозолей',
    coords: [53.9, 27.64],
    baseRadius: 1.7,
    baseEmissions: 150,
    baseEcoTax: 66,
  },
  {
    id: 'brewery',
    name: 'Минское пивоваренное производство',
    short: 'Пивзавод',
    description: 'Пищевое производство — выбросы котельной, паров и органических аэрозолей',
    coords: [53.906, 27.542],
    baseRadius: 1.4,
    baseEmissions: 95,
    baseEcoTax: 41,
  },
  {
    id: 'khimvolokno',
    name: 'Производство «Химволокно»',
    short: 'Химволокно',
    description: 'Химическое производство — выбросы органических растворителей и летучих соединений',
    coords: [53.837, 27.636],
    baseRadius: 2.1,
    baseEmissions: 220,
    baseEcoTax: 99,
  },
  {
    id: 'sukno',
    name: 'Городокская площадка «Сукно»',
    short: 'Сукно',
    description: 'Текстильное производство — выбросы котельной, красильного и отделочного производств',
    coords: [53.893, 27.518],
    baseRadius: 1.5,
    baseEmissions: 110,
    baseEcoTax: 48,
  },
];

export const MAX_INVESTMENT = 500; // тыс. руб.
