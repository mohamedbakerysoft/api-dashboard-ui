import type { demoResponse } from "@/lib/mock-data";

type Props = { loading: boolean; response: typeof demoResponse | null };

export function ResponseViewer({ loading, response }: Props) {
  return (
    <article className="panel response">
      <div className="panel-title"><div><p className="eyebrow">RESPONSE</p><h2>JSON viewer</h2></div>{response && <span className="success">200 OK · 184 ms</span>}</div>
      {loading && <div className="state"><span className="spinner" />Waiting for response…</div>}
      {!loading && !response && <div className="state">Run a request to inspect its response.</div>}
      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </article>
  );
}
