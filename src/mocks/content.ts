import blends from '@/assets/images/blends.jpg';
import heroCrystals from '@/assets/images/hero-crystals.jpg';
import history2014 from '@/assets/images/history/2014.jpg';
import historyPomor from '@/assets/images/history/pomor.jpg';
import historyRas from '@/assets/images/history/ras.jpg';
import historyToday from '@/assets/images/history/today.jpg';
import seaTexture from '@/assets/images/sea-texture.jpg';
import type { HistoryStep, NavLink, SaltKind, Social } from '@/types';

export const mainNav: NavLink[] = [
  { label: 'Каталог', href: '#catalog' },
  { label: 'Подарки', href: '#kinds' },
  { label: 'Новости', href: '#socials' },
  { label: 'О нас', href: '#history' },
];

export const heroStats = [
  { value: '67', label: 'микроэлементов' },
  { value: 'XVI', label: 'век технологии' },
  { value: '0', label: 'добавок и отбеливателей' },
];

/** Координаты бликов в процентах от фото первого экрана */
export const heroGlints = [
  { x: 51.8, y: 44, size: 10, delay: 0 },
  { x: 32.2, y: 72.2, size: 16, delay: 0.53 },
  { x: 41.6, y: 49.6, size: 22, delay: 1.06 },
  { x: 79.1, y: 50.5, size: 10, delay: 1.59 },
  { x: 19.7, y: 50.7, size: 16, delay: 2.12 },
  { x: 57.6, y: 49.2, size: 22, delay: 2.65 },
  { x: 47.4, y: 37.3, size: 10, delay: 3.18 },
  { x: 63.5, y: 44.7, size: 16, delay: 0.11 },
  { x: 90.3, y: 31, size: 22, delay: 0.64 },
  { x: 70.8, y: 26.1, size: 10, delay: 1.17 },
];

export const historySteps: HistoryStep[] = [
  {
    year: '2014',
    title: 'Возрождаем промысел',
    text: 'Небольшая команда возвращает на Белое море поморский солеваренный промысел.',
    image: history2014,
  },
  {
    year: 'XVI век',
    title: 'Выварка по-поморски',
    text: 'Воду медленно выпариваем на огне — так же, как варили соль поморы.',
    image: historyPomor,
  },
  {
    year: 'с РАН',
    title: 'Изучаем состав',
    text: 'Вместе с биологической станцией РАН: в нашей соли 67 микроэлементов.',
    image: historyRas,
  },
  {
    year: 'сегодня',
    title: 'На вашем столе',
    text: 'Новая солеварня в Чупе, десять купажей и первый в России соляной цветок.',
    image: historyToday,
  },
];

export const saltKinds: SaltKind[] = [
  {
    title: 'Чистая морская соль',
    text: 'Универсальная: для готовки, засолки и выпечки. Мягкий вкус без горечи.',
    image: seaTexture,
    cta: 'Купить →',
  },
  {
    title: 'Соляной цветок',
    text: 'Нежные кристаллы с поверхности воды. Посыпать готовое блюдо перед подачей.',
    image: heroCrystals,
    cta: 'Купить →',
  },
  {
    title: 'Соляные купажи',
    text: 'С клюквой, брусникой, можжевельником, фукусом — к рыбе, дичи и салатам.',
    image: blends,
    cta: 'Смотреть купажи →',
  },
];

export const partnerLogos: string[] = Object.values(
  import.meta.glob<string>('@/assets/images/partners/*.png', {
    eager: true,
    import: 'default',
  }),
);

export const socials: Social[] = [
  {
    id: 'vk',
    title: 'ВКонтакте',
    text: 'Новости солеварни, акции и розыгрыши',
    handle: 'vk.com/russian_arcticsalt',
    href: 'https://vk.com/russian_arcticsalt',
  },
  {
    id: 'telegram',
    title: 'Telegram',
    text: 'Рецепты, закулисье и новинки первыми',
    handle: 't.me/russian_arcticsalt',
    href: 'https://t.me/russian_arcticsalt',
  },
  {
    id: 'pinterest',
    title: 'Pinterest',
    text: 'Подборки сервировок и идей для подарков',
    handle: 'pin.it/4BIATwU',
    href: 'https://pin.it/4BIATwU',
  },
];

export const newsletterPerks = [
  'Новые купажи и сезонные наборы — раньше всех',
  'Рецепты от шеф-поваров ресторанов-партнёров',
  'Приглашения на фестивали и дегустации',
];

export const footerColumns: { title: string; links: string[] }[] = [
  { title: 'Меню', links: ['Главная', 'Каталог', 'Подарочные наборы', 'Новости', 'О нас'] },
  { title: 'Покупателям', links: ['Корзина', 'Доставка и оплата', 'Юридическим лицам', 'Возврат товаров'] },
];

export const contacts = {
  phone: '+7 (499) 994-99-83',
  email: 'info@arcticsalt.ru',
  hours: 'с 9 до 17',
};
