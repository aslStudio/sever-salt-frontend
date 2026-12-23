import { useState, type FormEvent } from 'react';
import seaTexture from '@/assets/images/sea-texture.jpg';
import { Section, SectionLabel, SectionTitle } from '@/components/Section/Section';
import { Pill } from '@/components/ui/Pill';
import { api } from '@/mocks/api';
import { newsletterPerks } from '@/mocks/content';
import s from './Newsletter.module.scss';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [agree, setAgree] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    await api.subscribe(email);
    setStatus('done');
  };

  return (
    <Section theme="dark" className={s.section}>
      <div className={s.box}>
        <img className={s.bg} src={seaTexture} alt="" loading="lazy" />
        <div>
          <SectionLabel>Рассылка раз в месяц</SectionLabel>
          <SectionTitle>
            Узнавайте <em>первыми</em>
          </SectionTitle>
          <ul>
            {newsletterPerks.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div>
          {status === 'done' ? (
            <div className={s.done} role="status">
              Готово! Первое письмо придёт на <b>{email}</b>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className={s.input}>
                <input
                  type="email"
                  required
                  placeholder="Ваш e-mail"
                  aria-label="Ваш e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Pill as="button" type="submit" variant="sky" disabled={!agree || status === 'sending'}>
                  {status === 'sending' ? '…' : 'Подписаться'}
                </Pill>
              </div>
              <label className={s.agree}>
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <i aria-hidden />
                Согласен на обработку персональных данных
              </label>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
