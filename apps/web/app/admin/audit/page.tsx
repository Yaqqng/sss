const logs = [
  {
    id: 'l1',
    actor: 'support_1',
    action: 'subscription_sync_manual',
    target: 'sub_123',
    at: '2026-03-31T20:10:00Z',
  },
];

export default function AdminAuditPage() {
  return (
    <main className="container" style={{ paddingTop: 50, paddingBottom: 80 }}>
      <h1>Audit Log</h1>
      <section className="card" style={{ padding: 16 }}>
        {logs.map((log) => (
          <div key={log.id} className="card" style={{ padding: 12, marginBottom: 8 }}>
            <strong>{log.action}</strong>
            <p style={{ margin: '6px 0' }}>
              {log.actor} -> {log.target}
            </p>
            <small style={{ color: '#a1a1aa' }}>{log.at}</small>
          </div>
        ))}
      </section>
    </main>
  );
}
