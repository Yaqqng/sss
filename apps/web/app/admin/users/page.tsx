'use client';

import { useState } from 'react';
import { apiPost } from '../../../lib/api';

const users = [
  { id: 'u1', username: 'demo', email: 'demo@example.com', status: 'active', subscription: 'active' },
  { id: 'u2', username: 'alex', email: 'alex@example.com', status: 'blocked', subscription: 'disabled' },
];

export default function AdminUsersPage() {
  const [message, setMessage] = useState('');

  async function sync(id: string) {
    try {
      await apiPost(`/admin/subscriptions/${id}/sync`, {});
      setMessage('Синхронизация запущена');
    } catch {
      setMessage('Ошибка синхронизации');
    }
  }

  return (
    <main className="container" style={{ paddingTop: 50, paddingBottom: 80 }}>
      <h1>Пользователи</h1>
      <section className="card" style={{ padding: 16 }}>
        <input className="card" style={{ padding: 10, width: 320 }} placeholder="Поиск email / username" />
        <table style={{ width: '100%', marginTop: 12 }}>
          <thead>
            <tr>
              <th align="left">Username</th>
              <th align="left">Email</th>
              <th align="left">User status</th>
              <th align="left">Subscription</th>
              <th align="left">Действия</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.status}</td>
                <td>{user.subscription}</td>
                <td>
                  <button className="card" style={{ padding: '6px 8px' }} onClick={() => sync(user.id)}>
                    Sync
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {message ? <p style={{ marginTop: 12 }}>{message}</p> : null}
    </main>
  );
}
