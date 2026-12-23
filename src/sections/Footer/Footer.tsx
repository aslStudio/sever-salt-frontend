import logo from '@/assets/images/logo.png';
import { socialIcons } from '@/components/ui/Icons';
import { contacts, footerColumns, socials } from '@/mocks/content';
import s from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.brand}>
        <img className={s.logo} src={logo} alt="Соль Русского Севера" />
        <a href="#">Пользовательское соглашение</a>
        <a href="#">Политика конфиденциальности</a>
      </div>
      {footerColumns.map((col) => (
        <div key={col.title} className={s.col}>
          <h4>{col.title}</h4>
          {col.links.map((l) => (
            <a key={l} href="#">
              {l}
            </a>
          ))}
        </div>
      ))}
      <div className={`${s.col} ${s.contacts}`}>
        <h4>Контакты</h4>
        <a className={s.phone} href={`tel:${contacts.phone.replace(/[^\d+]/g, '')}`}>
          {contacts.phone}
        </a>
        <span>
          <a href={`mailto:${contacts.email}`}>{contacts.email}</a> · {contacts.hours}
        </span>
        <div className={s.socials}>
          {socials.map((soc) => {
            const Icon = socialIcons[soc.id];
            return (
              <a key={soc.id} href={soc.href} target="_blank" rel="noreferrer" aria-label={soc.title}>
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
      <div className={s.copy}>
        <span>© 2026 Соль Русского Севера · Сделано в Карелии</span>
        <span>Чупа · Белое море</span>
      </div>
    </footer>
  );
}
