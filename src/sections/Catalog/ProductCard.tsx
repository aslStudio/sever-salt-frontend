import { useState, type MouseEvent } from 'react';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types';
import s from './ProductCard.module.scss';

interface Props {
  product: Product;
  index: number;
  active: boolean;
  onToggle: () => void;
}

const formatPrice = (n: number) => `${n.toLocaleString('ru-RU')} ₽`;

export function ProductCard({ product, index, active, onToggle }: Props) {
  const { add } = useCart();
  const [weight, setWeight] = useState(product.variants[0].weight);
  const [added, setAdded] = useState(false);
  const variant = product.variants.find((v) => v.weight === weight) ?? product.variants[0];

  const addToCart = (e: MouseEvent) => {
    e.stopPropagation();
    add(product.id, weight);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className={[s.card, active && s.active].filter(Boolean).join(' ')}>
      <div className={s.top}>
        <div>
          <span className={s.no}>{String(index).padStart(2, '0')}</span>
          <span className={s.chip}>{product.chip}</span>
        </div>
        <button className={s.add} onClick={addToCart} aria-label={`Добавить «${product.title}» в корзину`}>
          +
        </button>
      </div>

      <button className={s.image} onClick={onToggle} aria-label={`Показать соль «${product.title}» крупно`}>
        <img className={s.macro} src={product.macro} alt="" loading="lazy" />
        <img className={s.jar} src={product.jar} alt={product.title} loading="lazy" />
        <span className={s.note}>{product.note}</span>
      </button>

      <h3>{product.title}</h3>
      <p className={s.desc}>{product.description}</p>

      <div className={s.row}>
        <div className={s.weights} role="radiogroup" aria-label="Фасовка">
          {product.variants.map((v) => (
            <button
              key={v.weight}
              role="radio"
              aria-checked={v.weight === weight}
              className={v.weight === weight ? s.on : undefined}
              onClick={() => setWeight(v.weight)}
            >
              {v.weight}
            </button>
          ))}
        </div>
        <div className={s.price}>{formatPrice(variant.price)}</div>
      </div>

      <button className={s.buy} onClick={addToCart}>
        {added ? 'Добавлено ✓' : (
          <>
            В корзину <span>→</span>
          </>
        )}
      </button>
    </article>
  );
}
