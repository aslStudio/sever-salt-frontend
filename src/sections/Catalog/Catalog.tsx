import { useEffect, useMemo, useState } from 'react';
import { Pill } from '@/components/ui/Pill';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { api } from '@/mocks/api';
import { catalogTabs, catalogTotal, marqueeItems } from '@/mocks/products';
import type { CatalogTab, Product } from '@/types';
import { ProductCard } from './ProductCard';
import s from './Catalog.module.scss';

export function Catalog() {
  const isMobile = useIsMobile();
  const [products, setProducts] = useState<Product[] | null>(null);
  const [tab, setTab] = useState<CatalogTab['id']>('all');
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    api.getProducts().then(setProducts);
  }, []);

  const visible = useMemo(() => {
    const list = (products ?? []).filter((p) => tab === 'all' || p.category === tab);
    return isMobile ? list.slice(0, 4) : list;
  }, [products, tab, isMobile]);

  const marquee = [...marqueeItems, ...marqueeItems];

  return (
    <section className={s.catalog} id="catalog">
      <div className={s.marqueeWrap}>
        <div className={s.marquee}>
          {marquee.map((item, i) => (
            <span key={i} aria-hidden={i >= marqueeItems.length}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className={s.head}>
        <div>
          <div className={s.label}>Коллекция</div>
          <h2>
            Соль, какой её <em>сварило море</em>
          </h2>
        </div>
        <div className={s.tabs} role="tablist">
          {catalogTabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={[s.tab, tab === t.id && s.on].filter(Boolean).join(' ')}
              onClick={() => setTab(t.id)}
            >
              {t.label}
              <sup>{t.count}</sup>
            </button>
          ))}
        </div>
      </div>

      {products === null ? (
        <div className={s.grid}>
          {Array.from({ length: isMobile ? 4 : 6 }, (_, i) => (
            <div key={i} className={s.skeleton} />
          ))}
        </div>
      ) : visible.length ? (
        <div className={s.grid} key={tab}>
          {visible.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i + 1}
              active={activeId === p.id}
              onToggle={() => setActiveId((cur) => (cur === p.id ? null : p.id))}
            />
          ))}
        </div>
      ) : (
        <div className={s.empty}>
          Позиции этой категории появятся в&nbsp;демо позже.
          <button onClick={() => setTab('all')}>Показать все</button>
        </div>
      )}

      <div className={s.more}>
        <span className={s.label}>
          Показано {visible.length} из {catalogTotal}
          {!isMobile && ' · 70, 200 и 400 г'}
        </span>
        <Pill variant="dark">{isMobile ? 'Вся коллекция →' : 'Смотреть всю коллекцию →'}</Pill>
      </div>
    </section>
  );
}
