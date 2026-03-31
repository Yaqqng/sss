export default function AdminPage() {
  return (
    <main className="container" style={{ paddingTop: 50, paddingBottom: 80 }}>
      <h1>Админ-панель</h1>
      <section className="card" style={{ padding: 16 }}>
        <h2>Разделы</h2>
        <div style={{ display: 'flex', gap: 10 }}>
          <a className="card" style={{ padding: '10px 14px' }} href="/admin/users">
            Пользователи
          </a>
          <a className="card" style={{ padding: '10px 14px' }} href="/admin/audit">
            Audit log
          </a>
        </div>
      </section>
    </main>
  );
}
