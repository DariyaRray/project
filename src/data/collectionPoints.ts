export type WasteType = 'plastic' | 'glass' | 'metal' | 'paper';

export interface CollectionPoint {
  id: string;
  type: WasteType;
  name: string;
  address: string;
  coords: [number, number];
  accepts: string;
}

export const WASTE_TYPES: Record<WasteType, { label: string; color: string }> = {
  plastic: { label: 'Пластик', color: '#0e7490' },
  glass: { label: 'Стеклотара', color: '#7c8b16' },
  metal: { label: 'Металлолом', color: '#b45309' },
  paper: { label: 'Бумага', color: '#1d4ed8' },
};

export const COLLECTION_POINTS: CollectionPoint[] = [
  // Пластик
  { id: 'pl1', type: 'plastic', name: 'Пункт приёма ПЭТ-тары', address: 'пр-т Независимости, 76 (у ТЦ «Силуэт»)', coords: [53.922, 27.579], accepts: 'ПЭТ-бутылки, ПНД, плёнка' },
  { id: 'pl2', type: 'plastic', name: 'Приём вторичного пластика', address: 'Комаровский рынок, стоянка №3', coords: [53.937, 27.573], accepts: 'ПЭТ, полипропилен, канистры' },
  { id: 'pl3', type: 'plastic', name: 'Контейнерная площадка «Вторсырьё»', address: 'ул. Притыцкого, 42', coords: [53.912, 27.48], accepts: 'ПЭТ-бутылки, ПНД-упаковка' },
  { id: 'pl4', type: 'plastic', name: 'Пункт приёма пластика', address: 'ул. Плеханова, 8', coords: [53.856, 27.665], accepts: 'ПЭТ, ПВХ, стрейч-плёнка' },
  { id: 'pl5', type: 'plastic', name: 'Приём полимерного сырья', address: 'ул. Уборевича, 122', coords: [53.857, 27.684], accepts: 'ПЭТ-бутылки, бытовая тара' },

  // Стеклотара
  { id: 'gl1', type: 'glass', name: 'Пункт приёма стеклотары', address: 'ул. Немига, 5', coords: [53.907, 27.547], accepts: 'Бутылки, банки (бой и тара)' },
  { id: 'gl2', type: 'glass', name: 'Приём стеклобоя', address: 'ТЦ «Замок», парковка', coords: [53.922, 27.487], accepts: 'Стеклобой, бутылки, банки' },
  { id: 'gl3', type: 'glass', name: 'Заготовительный пункт стеклотары', address: 'пр-т Газеты «Правда», 20', coords: [53.915, 27.522], accepts: 'Бутылки, банки, стеклобой' },
  { id: 'gl4', type: 'glass', name: 'Пункт сбора стекла', address: 'ул. Кошевого, 7', coords: [53.874, 27.615], accepts: 'Стеклобой любого цвета' },
  { id: 'gl5', type: 'glass', name: 'Приём стеклотары', address: 'ул. Гурского, 30', coords: [53.885, 27.451], accepts: 'Бутылки, банки' },

  // Металлолом
  { id: 'me1', type: 'metal', name: 'Приём металлолома', address: 'ул. Солтыса, 112', coords: [53.852, 27.562], accepts: 'Чёрный и цветной лом' },
  { id: 'me2', type: 'metal', name: 'Пункт приёма металла', address: 'ул. Карастояновой, 22', coords: [53.928, 27.666], accepts: 'Лом алюминия, меди, стали' },
  { id: 'me3', type: 'metal', name: 'Вторчермет — приёмный пункт', address: 'ул. Шаранговича, 19', coords: [53.883, 27.469], accepts: 'Чёрный лом, жесть' },
  { id: 'me4', type: 'metal', name: 'Приём цветного металла', address: 'ул. Серафимовича, 5', coords: [53.9, 27.617], accepts: 'Медь, латунь, алюминий' },
  { id: 'me5', type: 'metal', name: 'Пункт сбора лома', address: 'ул. Ташкентская, 14', coords: [53.868, 27.7], accepts: 'Бытовой и промышленный лом' },

  // Бумага
  { id: 'pa1', type: 'paper', name: 'Приём макулатуры', address: 'ул. Кальварийская, 17', coords: [53.906, 27.526], accepts: 'Картон, газеты, офисная бумага' },
  { id: 'pa2', type: 'paper', name: 'Пункт сбора вторсырья', address: 'пр-т Независимости, 116', coords: [53.932, 27.588], accepts: 'Макулатура, картон' },
  { id: 'pa3', type: 'paper', name: 'Заготовительный пункт «Бумприбор»', address: 'ул. Мельникайте, 6', coords: [53.918, 27.511], accepts: 'Картон, книги, журналы' },
  { id: 'pa4', type: 'paper', name: 'Приём картона и бумаги', address: 'ул. Уманская, 54', coords: [53.894, 27.545], accepts: 'Гофрокартон, архивы' },
  { id: 'pa5', type: 'paper', name: 'Пункт сбора макулатуры', address: 'ул. Ваупшасова, 10', coords: [53.878, 27.679], accepts: 'Картон, газеты, тетради' },
];
