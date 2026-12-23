import { useEffect, useState } from 'react';
import logo from '@/assets/images/logo.png';
import s from './Splash.module.scss';

const bubbles = [
  { left: '18%', delay: '0s', size: 5 },
  { left: '31%', delay: '1.3s', size: 3 },
  { left: '47%', delay: '0.6s', size: 6 },
  { left: '63%', delay: '2s', size: 4 },
  { left: '78%', delay: '0.9s', size: 5 },
  { left: '88%', delay: '2.6s', size: 3 },
];

/** Сплэш «прилив»: две волны уезжают вверх и открывают первый экран */
export function Splash() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.classList.add('lock');
    const unlock = setTimeout(() => document.body.classList.remove('lock'), 3300);
    const t = setTimeout(() => setDone(true), 4600);
    return () => {
      clearTimeout(unlock);
      clearTimeout(t);
      document.body.classList.remove('lock');
    };
  }, []);

  if (done) return null;

  return (
    <div className={s.root} aria-hidden>
      <div className={s.back} />
      <div className={s.front}>
        {bubbles.map((b) => (
          <i
            key={b.left}
            className={s.bubble}
            style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay }}
          />
        ))}
        <img className={s.logo} src={logo} alt="" />
        <svg className={s.wave} viewBox="0 0 180 24">
          <path d="M0 12 C 15 2, 30 2, 45 12 S 75 22, 90 12 S 120 2, 135 12 S 165 22, 180 12" />
        </svg>
        <div className={s.caption}>Белое море · Чупа · с 2014 года</div>
      </div>
    </div>
  );
}
