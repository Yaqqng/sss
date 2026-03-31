'use client';

import { FormEvent, useState } from 'react';
import { apiPost } from '../../../lib/api';

export default function CabinetSettingsPage() {
  const [message, setMessage] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await apiPost('/cabinet/me/password', {
        currentPassword: form.get('currentPassword'),
        newPassword: form.get('newPassword'),
      });
      setMessage('Пароль обновлен');
    } catch {
      setMessage('Не удалось обновить пароль');
    }
  }

  return (
    <main className="container" style={{ paddingTop: 50, paddingBottom: 80 }}>
      <h1>Настройки</h1>
      <section className="card" style={{ padding: 16 }}>
        <h2>Смена пароля</h2>
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 10, maxWidth: 480 }}>
          <input
            className="card"
            style={{ padding: 10 }}
            placeholder="Текущий пароль"
            type="password"
            name="currentPassword"
          />
          <input
            className="card"
            style={{ padding: 10 }}
            placeholder="Новый пароль"
            type="password"
            name="newPassword"
          />
          <button className="card" style={{ padding: '10px 14px', width: 180 }}>
            Сохранить
          </button>
        </form>
        {message ? <p>{message}</p> : null}
      </section>
    </main>
  );
}
