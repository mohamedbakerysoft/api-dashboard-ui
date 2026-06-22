type Props = { running: boolean; onRun: () => void };

export function RequestBuilder({ running, onRun }: Props) {
  return (
    <article className="panel">
      <div className="panel-title"><div><p className="eyebrow">REQUEST</p><h2>Search endpoint</h2></div><button className="ghost">Reset</button></div>
      <label>Endpoint</label>
      <div className="endpoint"><select defaultValue="GET" aria-label="HTTP method"><option>GET</option><option>POST</option></select><input aria-label="Endpoint URL" defaultValue="/v1/search" /></div>
      <label>Query parameters</label>
      <div className="param"><input defaultValue="q" aria-label="Parameter name" /><input defaultValue="laravel api architecture" aria-label="Parameter value" /></div>
      <div className="param"><input defaultValue="limit" aria-label="Parameter name" /><input defaultValue="10" aria-label="Parameter value" /></div>
      <button className="add">+ Add parameter</button>
      <button className="run" onClick={onRun} disabled={running}>{running ? "Sending…" : "Run request →"}</button>
      <p className="hint">Demo mode — no external request will be sent.</p>
    </article>
  );
}
