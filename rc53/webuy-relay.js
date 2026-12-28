  // RC103.1 • Keep existing LINE processing independent of reference matching.
  if (events.every(e => e?.source?.type === "user" && (e.type === "unsend" || (e.type === "message" && e.message?.type === "text" && /\bAM(?:04|0[6-9]|1[0-2])-[0-9A-F]{16}\b/i.test(e.message.text))))) {
    ctx.waitUntil(fetch("https://amphon-line-rc103.amphon-ai-ops-sandbox.workers.dev/line/webuy", {
      method: "POST", redirect: "error", body: raw, headers: { "content-type": "application/json", "x-line-signature": signature },
      signal: AbortSignal.timeout(5000)
    }).then(r => { if (!r.ok) console.warn("RC103 relay", r.status); }).catch(() => console.warn("RC103 unavailable")));
  }
