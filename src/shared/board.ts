import type { Tile } from './types';

export const BOARD: Tile[] = [
  { id: 0, name: 'СТАРТ', type: 'go', description: 'Получите $200 при прохождении' },
  {
    id: 1, name: 'Средиземноморская ул.', type: 'property',
    price: 60, rent: [2, 10, 30, 90, 160, 250], colorGroup: 'brown', houseCost: 50, mortgage: 30,
  },
  { id: 2, name: 'Общественная казна', type: 'community-chest' },
  {
    id: 3, name: 'Балтийская ул.', type: 'property',
    price: 60, rent: [4, 20, 60, 180, 320, 450], colorGroup: 'brown', houseCost: 50, mortgage: 30,
  },
  { id: 4, name: 'Подоходный налог', type: 'income-tax', taxAmount: 200 },
  { id: 5, name: 'Чтение Ж/Д', type: 'railroad', price: 200, mortgage: 100 },
  {
    id: 6, name: 'Восточная ул.', type: 'property',
    price: 100, rent: [6, 30, 90, 270, 400, 550], colorGroup: 'light-blue', houseCost: 50, mortgage: 50,
  },
  { id: 7, name: 'Шанс', type: 'chance' },
  {
    id: 8, name: 'Вермонтская ул.', type: 'property',
    price: 100, rent: [6, 30, 90, 270, 400, 550], colorGroup: 'light-blue', houseCost: 50, mortgage: 50,
  },
  {
    id: 9, name: 'Коннектикутская ул.', type: 'property',
    price: 120, rent: [8, 40, 100, 300, 450, 600], colorGroup: 'light-blue', houseCost: 50, mortgage: 60,
  },
  { id: 10, name: 'Тюрьма / Просто посещение', type: 'jail' },
  {
    id: 11, name: 'Сент-Чарльз Плейс', type: 'property',
    price: 140, rent: [10, 50, 150, 450, 625, 750], colorGroup: 'pink', houseCost: 100, mortgage: 70,
  },
  { id: 12, name: 'Электрическая компания', type: 'utility', price: 150, mortgage: 75 },
  {
    id: 13, name: 'Штаты Авеню', type: 'property',
    price: 140, rent: [10, 50, 150, 450, 625, 750], colorGroup: 'pink', houseCost: 100, mortgage: 70,
  },
  {
    id: 14, name: 'Вирджиния Авеню', type: 'property',
    price: 160, rent: [12, 60, 180, 500, 700, 900], colorGroup: 'pink', houseCost: 100, mortgage: 80,
  },
  { id: 15, name: 'Пенсильванская Ж/Д', type: 'railroad', price: 200, mortgage: 100 },
  {
    id: 16, name: 'Сент-Джеймс Плейс', type: 'property',
    price: 180, rent: [14, 70, 200, 550, 750, 950], colorGroup: 'orange', houseCost: 100, mortgage: 90,
  },
  { id: 17, name: 'Общественная казна', type: 'community-chest' },
  {
    id: 18, name: 'Теннесси Авеню', type: 'property',
    price: 180, rent: [14, 70, 200, 550, 750, 950], colorGroup: 'orange', houseCost: 100, mortgage: 90,
  },
  {
    id: 19, name: 'Нью-Йорк Авеню', type: 'property',
    price: 200, rent: [16, 80, 220, 600, 800, 1000], colorGroup: 'orange', houseCost: 100, mortgage: 100,
  },
  { id: 20, name: 'Бесплатная парковка', type: 'free-parking' },
  {
    id: 21, name: 'Кентукки Авеню', type: 'property',
    price: 220, rent: [18, 90, 250, 700, 875, 1050], colorGroup: 'red', houseCost: 150, mortgage: 110,
  },
  { id: 22, name: 'Шанс', type: 'chance' },
  {
    id: 23, name: 'Индиана Авеню', type: 'property',
    price: 220, rent: [18, 90, 250, 700, 875, 1050], colorGroup: 'red', houseCost: 150, mortgage: 110,
  },
  {
    id: 24, name: 'Иллинойс Авеню', type: 'property',
    price: 240, rent: [20, 100, 300, 750, 925, 1100], colorGroup: 'red', houseCost: 150, mortgage: 120,
  },
  { id: 25, name: 'Балтимор и Огайо', type: 'railroad', price: 200, mortgage: 100 },
  {
    id: 26, name: 'Атлантик Авеню', type: 'property',
    price: 260, rent: [22, 110, 330, 800, 975, 1150], colorGroup: 'yellow', houseCost: 150, mortgage: 130,
  },
  {
    id: 27, name: 'Вентнор Авеню', type: 'property',
    price: 260, rent: [22, 110, 330, 800, 975, 1150], colorGroup: 'yellow', houseCost: 150, mortgage: 130,
  },
  { id: 28, name: 'Водопровод', type: 'utility', price: 150, mortgage: 75 },
  {
    id: 29, name: 'Марвин Гарденс', type: 'property',
    price: 280, rent: [24, 120, 360, 850, 1025, 1200], colorGroup: 'yellow', houseCost: 150, mortgage: 140,
  },
  { id: 30, name: 'Отправляйтесь в тюрьму', type: 'go-to-jail' },
  {
    id: 31, name: 'Пасифик Авеню', type: 'property',
    price: 300, rent: [26, 130, 390, 900, 1100, 1275], colorGroup: 'green', houseCost: 200, mortgage: 150,
  },
  {
    id: 32, name: 'Северная Каролина', type: 'property',
    price: 300, rent: [26, 130, 390, 900, 1100, 1275], colorGroup: 'green', houseCost: 200, mortgage: 150,
  },
  { id: 33, name: 'Общественная казна', type: 'community-chest' },
  {
    id: 34, name: 'Пенсильвания Авеню', type: 'property',
    price: 320, rent: [28, 150, 450, 1000, 1200, 1400], colorGroup: 'green', houseCost: 200, mortgage: 160,
  },
  { id: 35, name: 'Короткая линия', type: 'railroad', price: 200, mortgage: 100 },
  { id: 36, name: 'Шанс', type: 'chance' },
  {
    id: 37, name: 'Парк Плейс', type: 'property',
    price: 350, rent: [35, 175, 500, 1100, 1300, 1500], colorGroup: 'dark-blue', houseCost: 200, mortgage: 175,
  },
  { id: 38, name: 'Налог на роскошь', type: 'luxury-tax', taxAmount: 100 },
  {
    id: 39, name: 'Бродвей', type: 'property',
    price: 400, rent: [50, 200, 600, 1400, 1700, 2000], colorGroup: 'dark-blue', houseCost: 200, mortgage: 200,
  },
];

export const BOARD_SIZE = BOARD.length;

export function getTilesByGroup(group: string): number[] {
  return BOARD.filter((t) => t.colorGroup === group).map((t) => t.id);
}
