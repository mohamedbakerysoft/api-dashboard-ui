export const demoResponse = {
  meta: { request_id: "req_demo_7f3a", took_ms: 184, total: 2 },
  data: [
    { id: "doc_101", title: "Scaling Laravel APIs", score: 0.97, category: "backend" },
    { id: "doc_203", title: "Practical Multi-tenancy", score: 0.91, category: "architecture" }
  ]
};

export const usageLogs = [
  { id: 1, time: "2 min ago", method: "GET", endpoint: "/v1/search", status: 200, latency: 184 },
  { id: 2, time: "18 min ago", method: "POST", endpoint: "/v1/indexes", status: 201, latency: 321 },
  { id: 3, time: "1 hour ago", method: "GET", endpoint: "/v1/search", status: 429, latency: 42 },
  { id: 4, time: "Yesterday", method: "DELETE", endpoint: "/v1/indexes/demo", status: 204, latency: 119 }
];
