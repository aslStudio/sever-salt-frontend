import type { CSSProperties, ReactNode } from 'react';
import s from './Section.module.scss';

interface SectionProps {
  id?: string;
  theme: 'dark' | 'light';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Section({ id, theme, className, style, children }: SectionProps) {
  return (
    <section id={id} className={[s.section, s[theme], className].filter(Boolean).join(' ')} style={style}>
      {children}
    </section>
  );
}

interface SectionHeadProps {
  label: string;
  title: ReactNode;
  text?: ReactNode;
}

export function SectionHead({ label, title, text }: SectionHeadProps) {
  return (
    <div className={s.head}>
      <div>
        <div className={s.label}>{label}</div>
        <h2 className={s.title}>{title}</h2>
      </div>
      {text && <p className={s.text}>{text}</p>}
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <div className={s.label}>{children}</div>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className={s.title}>{children}</h2>;
}
