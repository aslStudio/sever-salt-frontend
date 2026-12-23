import { Section, SectionHead } from '@/components/Section/Section';
import { Pill } from '@/components/ui/Pill';
import { partnerLogos } from '@/mocks/content';
import s from './Partners.module.scss';

export function Partners() {
  const track = [...partnerLogos, ...partnerLogos];

  return (
    <Section theme="light" id="partners">
      <SectionHead
        label="Партнёры"
        title={
          <>
            Нам <em>доверяют</em>
          </>
        }
        text="Рестораны, пекарни, фермерские магазины, Ozon и Яндекс Маркет."
      />
      <div className={s.window}>
        <div className={s.track}>
          {track.map((src, i) => (
            <div key={i} className={s.tile} aria-hidden={i >= partnerLogos.length}>
              <img src={src} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      <div className={s.bar}>
        <div className={s.count}>
          <b>20+</b>
          <span>партнёров по всей России — от ресторанов до маркетплейсов</span>
        </div>
        <Pill variant="sea">Стать партнёром →</Pill>
      </div>
    </Section>
  );
}
