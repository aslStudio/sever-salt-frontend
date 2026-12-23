import type { CSSProperties } from 'react';
import { CartProvider } from '@/context/CartContext';
import { Catalog } from '@/sections/Catalog/Catalog';
import { Consultation } from '@/sections/Consultation/Consultation';
import { Footer } from '@/sections/Footer/Footer';
import { Hero } from '@/sections/Hero/Hero';
import { History } from '@/sections/History/History';
import { Kinds } from '@/sections/Kinds/Kinds';
import { Newsletter } from '@/sections/Newsletter/Newsletter';
import { Partners } from '@/sections/Partners/Partners';
import { Socials } from '@/sections/Socials/Socials';
import { Splash } from '@/sections/Splash/Splash';

/** ?nosplash — открыть сразу без заставки (удобно при разработке) */
const showSplash =
  !new URLSearchParams(window.location.search).has('nosplash') &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function App() {
  return (
    <CartProvider>
      <div style={showSplash ? undefined : ({ '--intro': '0s' } as CSSProperties)}>
        {showSplash && <Splash />}
        <main>
          <Hero />
          <Catalog />
          <History />
          <Kinds />
          <Consultation />
          <Partners />
          <Socials />
          <Newsletter />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
