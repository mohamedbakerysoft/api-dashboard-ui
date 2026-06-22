export function ApiKeys() {
  return (
    <section className="section" id="keys">
      <div className="section-head"><div><p className="eyebrow">SECURITY</p><h2>API keys</h2></div><button className="run compact">Create key</button></div>
      <div className="key-row"><div><strong>Development</strong><code> demo_sk_••••••••••••8f21</code><small>Created May 14 · Last used 2 minutes ago</small></div><button className="danger">Revoke</button></div>
      <p className="hint">Keys are mock, masked, and never persisted.</p>
    </section>
  );
}
