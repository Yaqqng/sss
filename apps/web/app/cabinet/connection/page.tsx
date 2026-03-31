'use client';

import { useState } from 'react';
import { apiPost } from '../../../lib/api';

export default function ConnectionPage() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');
  const url = 'https://sub.svc-eclipse.tech/demo-token';

  async function refresh() {
    try {
      await apiPost('/cabinet/subscription/refresh', {});
      setStatus('Синхронизация запущена');
    } catch {
      setStatus('Ошибка синхронизации');
    }
  }

  return (
    <main className="container" style={{ paddingTop: 50, paddingBottom: 80 }}>
      <h1>Подключение</h1>
      <section className="card" style={{ padding: 16 }}>
        <p>Subscription URL</p>
        <code>{url}</code>
        <div style={{ marginTop: 12, display: 'flex', gap: 10 }}>
          <button
            className="card"
            style={{ padding: '8px 12px' }}
            onClick={async () => {
              await navigator.clipboard.writeText(url);
              setCopied(true);
            }}
          >
            {copied ? 'Скопировано' : 'Копировать'}
          </button>
          <button className="card" style={{ padding: '8px 12px' }} onClick={refresh}>
            Обновить
          </button>
        </div>
      </section>
      <section className="card" style={{ padding: 16, marginTop: 12 }}>
        <p>QR-код будет отображаться здесь после подключения генератора.</p>
      </section>
      {status ? <p>{status}</p> : null}
    </main>
  );
}
