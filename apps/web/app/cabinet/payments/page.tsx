'use client';

import { useState } from 'react';
import { apiPost } from '../../../lib/api';

const plans: Array<{ code: 'm1' | 'm3' | 'm6' | 'm12'; label: string; price: number }> = [
  { code: 'm1', label: '1 месяц', price: 119 },
  { code: 'm3', label: '3 месяца', price: 269 },
  { code: 'm6', label: '6 месяцев', price: 599 },
  { code: 'm12', label: '12 месяцев', price: 999 },
];

export default function CabinetPaymentsPage() {
  const [status, setStatus] = useState('');

  async function pay(planCode: 'm1' | 'm3' | 'm6' | 'm12') {
    try {
      const data = await apiPost<{ paymentUrl: string }>('/cabinet/payments/create', { planCode });
      setStatus(`Ссылка на оплату создана: ${data.paymentUrl}`);
    } catch {
      setStatus('Не удалось создать платеж');
    }
  }

  return (
    <main className="container" style={{ paddingTop: 50, paddingBottom: 80 }}>
      <h1>Продление подписки</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
        {plans.map((plan) => (
          <article key={plan.code} className="card" style={{ padding: 16 }}>
            <h3 style={{ marginTop: 0 }}>{plan.label}</h3>
            <p>{plan.price} ₽</p>
            <button className="card" style={{ padding: '8px 12px' }} onClick={() => pay(plan.code)}>
              Оплатить
            </button>
          </article>
        ))}
      </div>
      {status ? <p style={{ marginTop: 12 }}>{status}</p> : null}
    </main>
  );
}
