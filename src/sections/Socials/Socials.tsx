import { Section, SectionHead } from '@/components/Section/Section';
import { socialIcons } from '@/components/ui/Icons';
import { socials } from '@/mocks/content';
import s from './Socials.module.scss';

export function Socials() {
  return (
    <Section theme="dark" id="socials" className={s.section}>
      <SectionHead
        label="Соцсети"
        title={
          <>
            Будьте <em>на связи</em>
          </>
        }
        text="Показываем, как варится соль, делимся рецептами и первыми рассказываем о новых купажах."
      />
      <div className={s.grid}>
        {socials.map((soc) => {
          const Icon = socialIcons[soc.id];
          return (
            <a key={soc.id} href={soc.href} target="_blank" rel="noreferrer" className={s.card}>
              <div className={s.top}>
                <span className={s.icon}>
                  <Icon />
                </span>
                <span className={s.arrow}>↗</span>
              </div>
              <div>
                <h3>{soc.title}</h3>
                <p>{soc.text}</p>
                <small>{soc.handle}</small>
              </div>
            </a>
          );
        })}
      </div>
    </Section>
  );
}
