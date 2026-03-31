const plans = [
  { name: '1 месяц', price: '119 ₽' },
  { name: '3 месяца', price: '269 ₽' },
  { name: '6 месяцев', price: '599 ₽' },
  { name: '12 месяцев', price: '999 ₽' },
];

export default function HomePage() {
  return (
    <main>
      <section className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
        <small style={{ color: '#71717a' }}>admovich.ru</small>
      </section>

      <section className="container" style={{ paddingTop: 80, paddingBottom: 80 }}>
        <h1 style={{ fontSize: 48, margin: 0 }}>Eclipse Service</h1>
        <p style={{ color: '#a1a1aa', maxWidth: 600 }}>
          Свобода интернета с безопасным VPN. Быстрый запуск, простая оплата, стабильный доступ.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <a className="card" href="/cabinet" style={{ padding: '12px 18px' }}>
            Начать
          </a>
          <a className="card" href="/auth" style={{ padding: '12px 18px' }}>
            Войти
          </a>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 80 }}>
        <h2>Преимущества</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
          <article className="card" style={{ padding: 16 }}>Стабильные серверы в разных странах</article>
          <article className="card" style={{ padding: 16 }}>Быстрый запуск за 2 минуты</article>
          <article className="card" style={{ padding: 16 }}>Единый subscription URL для клиентов</article>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 80 }}>
        <h2>Как это работает</h2>
        <ol>
          <li>Регистрируетесь в Eclipse Service</li>
          <li>Оплачиваете подходящий тариф</li>
          <li>Подключаете URL в VPN-клиент</li>
        </ol>
      </section>

      <section className="container" style={{ paddingBottom: 80 }}>
        <h2>Тарифы</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
          {plans.map((plan) => (
            <article key={plan.name} className="card" style={{ padding: 16 }}>
              <h3 style={{ marginTop: 0 }}>{plan.name}</h3>
              <strong>{plan.price}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 80 }}>
        <h2>Устройства</h2>
        <p style={{ color: '#a1a1aa' }}>Windows, macOS, Linux, iOS, Android и роутеры.</p>
      </section>

      <section className="container" style={{ paddingBottom: 80 }}>
        <h2>FAQ</h2>
        <div className="card" style={{ padding: 16 }}>
          <p><strong>Нужна ли верификация email?</strong> Нет, вход доступен сразу после регистрации.</p>
          <p><strong>Как продлить?</strong> Оплатите тариф, время добавится к текущей подписке.</p>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 80 }}>
        <div className="card" style={{ padding: 20 }}>
          <h2>Готовы подключиться?</h2>
          <a href="/cabinet" className="card" style={{ padding: '10px 14px', display: 'inline-block' }}>
            Перейти в кабинет
          </a>
        </div>
      </section>

      <footer className="container" style={{ paddingBottom: 40, color: '#71717a' }}>
        Eclipse Service · Поддержка: @sup_eclipse_bot
      </footer>
    </main>
  );
}
