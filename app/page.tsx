"use client";

import { useState } from "react";
import { ApiKeys } from "@/components/api-keys";
import { RequestBuilder } from "@/components/request-builder";
import { ResponseViewer } from "@/components/response-viewer";
import { UsageLogs } from "@/components/usage-logs";
import { demoResponse } from "@/lib/mock-data";

export default function Dashboard() {
  const [running, setRunning] = useState(false);
  const [response, setResponse] = useState<typeof demoResponse | null>(demoResponse);

  const run = () => {
    setRunning(true); setResponse(null);
    window.setTimeout(() => { setResponse(demoResponse); setRunning(false); }, 650);
  };

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span>⌁</span> API Console</div>
        <nav><a className="active" href="#playground">Playground</a><a href="#logs">Usage logs</a><a href="#keys">API keys</a></nav>
        <div className="profile"><span className="avatar">MM</span><div>Mohamed Mahdy<small>Developer plan</small></div></div>
      </aside>
      <section className="content">
        <header><div><p className="eyebrow">DEVELOPER TOOLS</p><h1>API playground</h1></div><span className="status">● All systems operational</span></header>
        <section id="playground" className="playground">
          <RequestBuilder running={running} onRun={run} />
          <ResponseViewer loading={running} response={response} />
        </section>
        <UsageLogs />
        <ApiKeys />
      </section>
    </main>
  );
}
