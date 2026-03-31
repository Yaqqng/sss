const isBlocked = false;

export default function CabinetPage() {
  if (isBlocked) {
    return (
      <main className="container" style={{ paddingTop: 80 }}>
        <div className="card" style={{ padding: 24 }}>
          <h1>Аккаунт заблокирован</h1>
          <p>Доступ к subscription URL временно ограничен.</p>
          <a href="https://t.me/sup_eclipse_bot">@sup_eclipse_bot</a>
        </div>
      </main>
    );
  }

  return (
    <main className="container" style={{ paddingTop: 50, paddingBottom: 80 }}>
      <h1>Личный кабинет</h1>
      <nav style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
        <a className="card" href="/cabinet/connection" style={{ padding: '8px 12px' }}>
          Подключение
        </a>
        <a className="card" href="/cabinet/payments" style={{ padding: '8px 12px' }}>
          Продлить
        </a>
        <a className="card" href="/cabinet/settings" style={{ padding: '8px 12px' }}>
          Настройки
        </a>
      </nav>
      <div style={{ display: 'grid', gap: 12 }}>
        <section className="card" style={{ padding: 16 }}>
          <h2>Профиль</h2>
          <p>username: demo</p>
          <p>email: demo@example.com</p>
        </section>
        <section className="card" style={{ padding: 16 }}>
          <h2>Подписка</h2>
          <p>Статус: active</p>
          <p>Окончание: 2026-12-31</p>
          <p>Осталось: 275 дней</p>
          <p>Предупреждение: появится за 7/3/1 день до окончания</p>
          <p>Subscription URL: https://sub.svc-eclipse.tech/demo-token</p>
        </section>
        <section className="card" style={{ padding: 16 }}>
          <h2>Серверы</h2>
          <p>NL, DE, FI</p>
        </section>
        <section className="card" style={{ padding: 16 }}>
          <h2>Платежи</h2>
          <p>Последний платеж: 269 ₽</p>
        </section>
      </div>
    </main>
  );
}
