import { Section, SectionHead } from '@/components/Section/Section';
import { Pill } from '@/components/ui/Pill';
import { saltKinds } from '@/mocks/content';
import s from './Kinds.module.scss';

export function Kinds() {
  return (
    <Section theme="light" id="kinds">
      <SectionHead
        label="Узнайте свою соль"
        title={
          <>
            Три вида — <em>три задачи</em> на кухне
          </>
        }
      />
      <div className={s.grid}>
        {saltKinds.map((k, i) => (
          <a key={k.title} href="#catalog" className={s.card}>
            <img src={k.image} alt={k.title} loading="lazy" />
            <span className={s.no}>{String(i + 1).padStart(2, '0')}</span>
            <h3>{k.title}</h3>
            <p>{k.text}</p>
            <Pill as="span" variant="glass">
              {k.cta}
            </Pill>
          </a>
        ))}
      </div>
      <div className={s.note}>
        <span>
          Не знаете, какую выбрать? <b>Нутрициолог подскажет за 48 часов.</b>
        </span>
        <Pill variant="sea" href="#consultation">
          Задать вопрос →
        </Pill>
      </div>
    </Section>
  );
}
