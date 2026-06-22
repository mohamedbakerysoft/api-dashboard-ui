import { usageLogs } from "@/lib/mock-data";

export function UsageLogs() {
  return (
    <section className="section" id="logs">
      <div className="section-head"><div><p className="eyebrow">OBSERVABILITY</p><h2>Recent usage</h2></div><button className="ghost">Export CSV</button></div>
      <div className="table-wrap"><table><thead><tr><th>Time</th><th>Method</th><th>Endpoint</th><th>Status</th><th>Latency</th></tr></thead>
      <tbody>{usageLogs.map(log => <tr key={log.id}><td>{log.time}</td><td><b>{log.method}</b></td><td><code>{log.endpoint}</code></td><td><span className={log.status >= 400 ? "error" : "success"}>{log.status}</span></td><td>{log.latency} ms</td></tr>)}</tbody></table></div>
    </section>
  );
}
