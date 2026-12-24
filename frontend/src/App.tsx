import { FormEvent, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

export default function App() {
  const [repo, setRepo] = useState("");
  const [message, setMessage] = useState("Ready to start your first healing job.");
  const [loading, setLoading] = useState(false);

  async function startJob(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/healing/jobs`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ repositoryUrl: repo, teamName: "AutoCure", leaderName: "Developer", retryLimit: 3 }) });
      const data = await response.json();
      setMessage(response.ok ? `Job ${data.jobId.slice(0, 8)} queued successfully.` : data.error);
    } catch { setMessage("API is unavailable. Start the backend on port 5000."); }
    finally { setLoading(false); }
  }

  return <main>
    <nav><strong>✦ AutoCure</strong><span>AI Developer Platform</span><a href="#healing">Healing Agent</a></nav>
    <section className="hero">
      <p className="eyebrow">AUTONOMOUS CI/CD · API QUALITY</p>
      <h1>Find, test, and <em>heal</em> software faster.</h1>
      <p className="lead">A full-stack foundation for AI-assisted API testing and reviewable GitHub repository repairs.</p>
      <div className="stats"><div><b>2</b><span>Core workflows</span></div><div><b>8</b><span>Bug categories</span></div><div><b>3</b><span>Safety stop rules</span></div></div>
    </section>
    <section className="cards">
      <article><span>01</span><h2>API Test Studio</h2><p>Parse OpenAPI specifications, generate test cases, run Newman collections, and inspect endpoint-level results.</p><small>PLANNED NEXT → OpenAPI parser + LLM tests</small></article>
      <article><span>02</span><h2>Healing Agent</h2><p>Clone a repository, classify failures, propose validated fixes, and create a reviewable pull request.</p><small>FOUNDATION READY → job API + status flow</small></article>
    </section>
    <section id="healing" className="panel"><div><p className="eyebrow">STARTER WORKFLOW</p><h2>Queue a healing job</h2><p>GitHub validation, Docker sandboxing, and LLM repair agents will be connected in the next milestones.</p></div>
      <form onSubmit={startJob}><label>GitHub repository URL<input required value={repo} onChange={e => setRepo(e.target.value)} placeholder="https://github.com/owner/repository" /></label><button disabled={loading}>{loading ? "Queuing…" : "Start healing job"}</button><output>{message}</output></form>
    </section>
    <footer>AutoCure v0.1 · Built with React, TypeScript, Express, Docker, and LLM tooling.</footer>
  </main>;
}

