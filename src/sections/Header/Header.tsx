import { useEffect, useState } from 'react';
import logo from '@/assets/images/logo.png';
import { CloseIcon, MenuIcon, SearchIcon, socialIcons } from '@/components/ui/Icons';
import { Badge, Pill } from '@/components/ui/Pill';
import { useCart } from '@/context/CartContext';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { contacts, mainNav, socials } from '@/mocks/content';
import s from './Header.module.scss';

export function Header() {
  const isMobile = useIsMobile();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    if (!count) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 450);
    return () => clearTimeout(t);
  }, [count]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add('lock');
    return () => document.body.classList.remove('lock');
  }, [menuOpen]);

  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  const cart = (
    <Pill href="#catalog" className={bump ? s.bump : undefined} aria-label={`Корзина, товаров: ${count}`}>
      Корзина <Badge>{count}</Badge>
    </Pill>
  );

  const logoLink = (
    <a className={s.logo} href="#top">
      <img src={logo} alt="Соль Русского Севера" />
    </a>
  );

  return (
    <>
      <header className={s.header}>
        {isMobile ? (
          <Pill as="button" icon aria-label="Меню" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <MenuIcon />
          </Pill>
        ) : (
          <nav className={s.nav}>
            {mainNav.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        )}
        {logoLink}
        <div className={s.right}>
          {!isMobile && (
            <Pill as="button" icon aria-label="Поиск">
              <SearchIcon />
            </Pill>
          )}
          {cart}
        </div>
      </header>

      {isMobile && (
        <div className={[s.drawer, menuOpen && s.open].filter(Boolean).join(' ')} aria-hidden={!menuOpen}>
          <div className={s.drawerTop}>
            <Pill as="button" icon aria-label="Закрыть меню" onClick={() => setMenuOpen(false)}>
              <CloseIcon />
            </Pill>
            {logoLink}
            {cart}
          </div>
          <nav className={s.drawerNav}>
            {mainNav.map((l, i) => (
              <a key={l.label} href={l.href} style={{ transitionDelay: `${0.1 + i * 0.05}s` }} onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className={s.drawerBottom}>
            <a href={`tel:${contacts.phone.replace(/[^\d+]/g, '')}`} className={s.phone}>
              {contacts.phone}
            </a>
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
        </div>
      )}
    </>
  );
}
