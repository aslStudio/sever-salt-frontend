import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import s from './Pill.module.scss';

type Variant = 'outline' | 'sky' | 'sea' | 'dark' | 'glass';

type Common = {
  variant?: Variant;
  icon?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { as?: 'a' } & Omit<ComponentPropsWithoutRef<'a'>, keyof Common>;
type AsButton = Common & { as: 'button' } & Omit<ComponentPropsWithoutRef<'button'>, keyof Common>;
type AsSpan = Common & { as: 'span' };

export type PillProps = AsLink | AsButton | AsSpan;

export function Pill(props: PillProps) {
  const { variant = 'outline', icon, className, children } = props;
  const cls = [s.pill, s[variant], icon && s.icon, className].filter(Boolean).join(' ');

  if (props.as === 'button') {
    const { as: _as, variant: _v, icon: _i, className: _c, ...rest } = props;
    return (
      <button type="button" {...rest} className={cls}>
        {children}
      </button>
    );
  }
  if (props.as === 'span') return <span className={cls}>{children}</span>;

  const { as: _as, variant: _v, icon: _i, className: _c, ...rest } = props;
  return (
    <a href="#" {...rest} className={cls}>
      {children}
    </a>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className={s.badge}>{children}</span>;
}
