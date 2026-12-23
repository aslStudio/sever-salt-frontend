import type { Product, QuestionPayload } from '@/types';
import { products } from './products';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Мок-API: имитирует сетевые запросы, чтобы компоненты были готовы к реальному бэкенду */
export const api = {
  async getProducts(): Promise<Product[]> {
    await delay(300);
    return products;
  },

  async sendQuestion(payload: QuestionPayload): Promise<{ ok: true }> {
    await delay(900);
    console.info('[mock api] question', payload);
    return { ok: true };
  },

  async subscribe(email: string): Promise<{ ok: true }> {
    await delay(700);
    console.info('[mock api] subscribe', email);
    return { ok: true };
  },
};
