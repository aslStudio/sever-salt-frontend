import { Section, SectionHead } from '@/components/Section/Section';
import { historySteps } from '@/mocks/content';
import s from './History.module.scss';

const WAVE = 'M0 20 C 120 2, 240 2, 360 20 S 600 38, 720 20 S 960 2, 1080 20 S 1320 38, 1440 20';

export function History() {
  return (
    <Section theme="dark" id="history">
      <SectionHead
        label="Как рождается соль"
        title={
          <>
            Наша <em>история</em>
          </>
        }
        text="Состав, цвет и вкус соли зависят от акватории, погоды и глубины забора воды — поэтому каждая партия немного другая."
      />
      <div className={s.scroller}>
        <div className={s.timeline}>
          <svg className={s.wave} viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden>
            <path d={WAVE} />
            <path className={s.moving} d={WAVE} />
          </svg>
          <ol className={s.grid}>
            {historySteps.map((step) => (
              <li key={step.year} className={s.item}>
                <div className={s.point} />
                <img src={step.image} alt={step.title} loading="lazy" />
                <div className={s.year}>{step.year}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
