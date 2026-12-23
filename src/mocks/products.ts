import type { CatalogTab, Product } from '@/types';
import chokeberryJar from '@/assets/images/products/chokeberry-jar.png';
import chokeberryMacro from '@/assets/images/products/chokeberry-macro.jpg';
import cranberryJar from '@/assets/images/products/cranberry-jar.png';
import cranberryMacro from '@/assets/images/products/cranberry-macro.jpg';
import fucusJar from '@/assets/images/products/fucus-jar.png';
import fucusMacro from '@/assets/images/products/fucus-macro.jpg';
import juniperJar from '@/assets/images/products/juniper-jar.png';
import juniperMacro from '@/assets/images/products/juniper-macro.jpg';
import naturalJar from '@/assets/images/products/natural-jar.png';
import naturalMacro from '@/assets/images/products/natural-macro.jpg';
import seabuckthornJar from '@/assets/images/products/seabuckthorn-jar.png';
import seabuckthornMacro from '@/assets/images/products/seabuckthorn-macro.jpg';

const blendVariants = [
  { weight: '70 г', price: 990 },
  { weight: '200 г', price: 1490 },
];

export const products: Product[] = [
  {
    id: 'natural',
    category: 'pure',
    chip: 'Чистая',
    title: 'Натуральная морская соль',
    description: 'Белое море, без добавок',
    note: 'Мягкий вкус без горечи',
    jar: naturalJar,
    macro: naturalMacro,
    variants: [
      { weight: '70 г', price: 990 },
      { weight: '200 г', price: 1390 },
      { weight: '400 г', price: 2190 },
    ],
  },
  {
    id: 'juniper',
    category: 'blend',
    chip: 'Купаж',
    title: 'С можжевельником',
    description: 'Морская соль и можжевельник',
    note: 'Хвойная нота · к дичи',
    jar: juniperJar,
    macro: juniperMacro,
    variants: blendVariants,
  },
  {
    id: 'cranberry',
    category: 'blend',
    chip: 'Купаж',
    title: 'С клюквой',
    description: 'Морская соль и клюква',
    note: 'Кислинка · к рыбе',
    jar: cranberryJar,
    macro: cranberryMacro,
    variants: blendVariants,
  },
  {
    id: 'chokeberry',
    category: 'blend',
    chip: 'Купаж',
    title: 'С черноплодной рябиной',
    description: 'Морская соль и черноплодка',
    note: 'Терпкая · к мясу',
    jar: chokeberryJar,
    macro: chokeberryMacro,
    variants: blendVariants,
  },
  {
    id: 'seabuckthorn',
    category: 'blend',
    chip: 'Купаж',
    title: 'С облепихой',
    description: 'Морская соль и облепиха',
    note: 'Яркая · к салатам',
    jar: seabuckthornJar,
    macro: seabuckthornMacro,
    variants: blendVariants,
  },
  {
    id: 'fucus',
    category: 'blend',
    chip: 'Купаж',
    title: 'С фукусом',
    description: 'Морская соль и беломорский фукус',
    note: 'Йодная · к морепродуктам',
    jar: fucusJar,
    macro: fucusMacro,
    variants: blendVariants,
  },
];

/** Счётчики — как во всём каталоге (в демо загружена только часть позиций) */
export const catalogTabs: CatalogTab[] = [
  { id: 'all', label: 'Все', count: 10 },
  { id: 'blend', label: 'Купажи', count: 7 },
  { id: 'pure', label: 'Чистая соль', count: 2 },
  { id: 'flower', label: 'Соляной цветок', count: 1 },
  { id: 'set', label: 'Наборы', count: 3 },
];

export const catalogTotal = 10;

export const marqueeItems = [
  '67 микроэлементов',
  'Ручная выварка',
  'С биостанцией РАН',
  'Без антислёживателей',
  'Технология XVI века',
  'Fleur de Sel Белого моря',
  'Доставка по всей России',
];
