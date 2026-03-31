'use client';

import { FormEvent, useState } from 'react';
import { apiPost } from '../../lib/api';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [result, setResult] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      if (mode === 'register') {
        await apiPost('/auth/register', {
          username: form.get('username'),
          email: form.get('email'),
          password: form.get('password'),
        });
        setResult('Регистрация выполнена');
      } else {
        await apiPost('/auth/login', {
          login: form.get('login'),
          password: form.get('password'),
        });
        setResult('Вход выполнен');
      }
    } catch {
      setResult('Ошибка авторизации');
    }
  }

  return (
    <main className="container" style={{ paddingTop: 50, paddingBottom: 80 }}>
      <h1>{mode === 'login' ? 'Вход' : 'Регистрация'}</h1>
      <form onSubmit={onSubmit} className="card" style={{ padding: 16, display: 'grid', gap: 10, maxWidth: 420 }}>
        {mode === 'register' ? (
          <>
            <input className="card" style={{ padding: 10 }} name="username" placeholder="username" required />
            <input className="card" style={{ padding: 10 }} name="email" placeholder="email" required />
          </>
        ) : (
          <input
            className="card"
            style={{ padding: 10 }}
            name="login"
            placeholder="username или email"
            required
          />
        )}
        <input className="card" style={{ padding: 10 }} name="password" placeholder="password" type="password" />
        <button className="card" style={{ padding: '10px 14px' }}>
          {mode === 'login' ? 'Войти' : 'Создать аккаунт'}
        </button>
      </form>
      <div style={{ marginTop: 12, display: 'flex', gap: 10 }}>
        <button className="card" onClick={() => setMode('login')} style={{ padding: '8px 12px' }}>
          Login
        </button>
        <button className="card" onClick={() => setMode('register')} style={{ padding: '8px 12px' }}>
          Register
        </button>
      </div>
      {result ? <p style={{ marginTop: 14 }}>{result}</p> : null}
    </main>
  );
}
