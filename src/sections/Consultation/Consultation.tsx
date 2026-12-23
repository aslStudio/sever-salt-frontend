import { useState, type ChangeEvent, type FormEvent } from 'react';
import expert from '@/assets/images/expert.jpg';
import { Section, SectionLabel, SectionTitle } from '@/components/Section/Section';
import { Pill } from '@/components/ui/Pill';
import { api } from '@/mocks/api';
import type { QuestionPayload } from '@/types';
import s from './Consultation.module.scss';

const initial: QuestionPayload = { name: '', email: '', phone: '', question: '' };

type Status = 'idle' | 'sending' | 'sent';

export function Consultation() {
  const [form, setForm] = useState(initial);
  const [agree, setAgree] = useState(true);
  const [status, setStatus] = useState<Status>('idle');

  const bind = (key: keyof QuestionPayload) => ({
    value: form[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    await api.sendQuestion(form);
    setStatus('sent');
    setForm(initial);
  };

  return (
    <Section theme="dark" id="consultation">
      <div className={s.layout}>
        <div className={s.expert}>
          <img src={expert} alt="Эксперт Соли Русского Севера" loading="lazy" />
          <span className={s.tag}>Ответ за 48 часов</span>
          <div className={s.caption}>
            <b>Эксперт Соли Русского Севера</b>
            <span>Нутрициолог, консультант по питанию</span>
          </div>
        </div>

        <div>
          <SectionLabel>Консультация</SectionLabel>
          <SectionTitle>
            Не знаете, какую соль <em>выбрать?</em>
          </SectionTitle>
          <p className={s.lead}>Опишите вопрос о соли и питании — эксперт ответит в течение 48 часов.</p>

          {status === 'sent' ? (
            <div className={s.success} role="status">
              <b>Спасибо! Вопрос отправлен.</b>
              Эксперт ответит на почту в течение 48 часов.
              <button onClick={() => setStatus('idle')}>Задать ещё вопрос</button>
            </div>
          ) : (
            <form className={s.form} onSubmit={submit}>
              <label className={s.field}>
                <small>Ваше имя</small>
                <input required placeholder="Анна" autoComplete="name" {...bind('name')} />
              </label>
              <label className={s.field}>
                <small>E-mail</small>
                <input required type="email" placeholder="name@mail.ru" autoComplete="email" {...bind('email')} />
              </label>
              <label className={`${s.field} ${s.wide}`}>
                <small>Телефон (необязательно)</small>
                <input type="tel" placeholder="+7" autoComplete="tel" {...bind('phone')} />
              </label>
              <label className={`${s.field} ${s.wide} ${s.area}`}>
                <small>Ваш вопрос</small>
                <textarea required rows={3} placeholder="Какую соль выбрать для засолки рыбы?" {...bind('question')} />
              </label>
              <label className={s.check}>
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <i aria-hidden />
                Согласен на обработку персональных данных
              </label>
              <Pill as="button" type="submit" variant="sky" disabled={!agree || status === 'sending'}>
                {status === 'sending' ? 'Отправляем…' : 'Отправить вопрос'}
              </Pill>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
