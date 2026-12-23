import { useId, type CSSProperties } from 'react';
import heroCrystals from '@/assets/images/hero-crystals.jpg';
import sealImg from '@/assets/images/seal.png';
import seaTexture from '@/assets/images/sea-texture.jpg';
import { socialIcons } from '@/components/ui/Icons';
import { Pill } from '@/components/ui/Pill';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { heroGlints, heroStats, socials } from '@/mocks/content';
import { Header } from '@/sections/Header/Header';
import s from './Hero.module.scss';

const WORD = 'СЕВЕР';

const d = (offset: number) => ({ '--d': `${offset}s` }) as CSSProperties;

export function Hero() {
  const isMobile = useIsMobile();
  const sealPathId = useId();

  return (
    <section className={s.hero} id="top">
      <div className={s.photo}>
        <div className={s.kenBurns}>
          <img src={heroCrystals} alt="Кристаллы соляного цветка Белого моря на тёмном камне" />
          {heroGlints.map((g, i) => (
            <i
              key={i}
              className={s.glint}
              style={{ left: `${g.x}%`, top: `${g.y}%`, '--s': `${g.size}px`, '--gd': `${g.delay}s` } as CSSProperties}
            />
          ))}
          <div className={s.sweep} />
        </div>
      </div>

      <Header />

      <div className={`${s.text} ${s.appear}`} style={d(0.55)}>
        <div className={s.mono}>Чупа · Карелия · Белое море</div>
        <h1>
          Соль, сваренная по&nbsp;технологии <em>XVI&nbsp;века</em>
        </h1>
        <p>
          {isMobile
            ? 'Выпариваем воду Белого моря вручную — без консервантов и добавок.'
            : 'Выпариваем воду Белого моря вручную — без консервантов, антислёживателей и отбеливателей.'}
        </p>
        <div className={s.actions}>
          <Pill variant="sky" href="#catalog">
            {isMobile ? 'В каталог →' : 'Перейти в каталог →'}
          </Pill>
          <Pill href="#kinds">{isMobile ? 'Подобрать' : 'Подобрать соль'}</Pill>
        </div>
        <div className={s.stats}>
          {heroStats.map((st) => (
            <div key={st.label}>
              <b>{st.value}</b>
              <span>{st.label}</span>
            </div>
          ))}
        </div>
      </div>

      {!isMobile && (
        <div className={s.callout} style={d(1)}>
          <span className={s.dot} />
          <span className={s.line} />
          <p>
            <b>Fleur de Sel</b>соляной цветок — кристаллы с поверхности воды
          </p>
        </div>
      )}

      <div className={`${s.seal} ${s.appear}`} style={d(1)}>
        <svg viewBox="0 0 116 116">
          <defs>
            <path id={sealPathId} d="M58,58 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
          </defs>
          <text>
            <textPath href={`#${sealPathId}`}>ЕДИНСТВЕННАЯ СОЛЕВАРНЯ В РОССИИ ✦ </textPath>
          </text>
        </svg>
        <img src={sealImg} alt="Единственная солеварня в России" />
      </div>

      {!isMobile && (
        <div className={`${s.socials} ${s.appear}`} style={d(0.9)}>
          {socials.map((soc) => {
            const Icon = socialIcons[soc.id];
            return (
              <a key={soc.id} href={soc.href} target="_blank" rel="noreferrer" aria-label={soc.title}>
                <Icon />
              </a>
            );
          })}
        </div>
      )}

      <div className={s.word} aria-hidden style={{ '--texture': `url(${seaTexture})` } as CSSProperties}>
        {[...WORD].map((ch, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties}>
            {ch}
          </span>
        ))}
      </div>
    </section>
  );
}
