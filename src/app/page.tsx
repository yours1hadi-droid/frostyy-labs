"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowUpRight, Box, Clock3, Cpu, HardDrive, Plus, Server, ShieldCheck, Sparkles, Trash2, Zap } from "lucide-react";

type Lab = { id: string; name: string; plan: string; createdAt: number; status: "Running" | "Stopped" };

const DURATION = 60 * 60 * 1000;

export default function Home() {
  const [labs, setLabs] = useState<Lab[]>([]);
  const [name, setName] = useState("");
  const [plan, setPlan] = useState("Starter");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { setLabs(JSON.parse(localStorage.getItem("frostyy-labs") || "[]")); } catch { setLabs([]); }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("frostyy-labs", JSON.stringify(labs));
  }, [labs, ready]);

  useEffect(() => {
    const timer = setInterval(() => {
      setLabs(current => current.map(l => Date.now() - l.createdAt >= DURATION ? { ...l, status: "Stopped" } : l));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  function createLab(e: React.FormEvent) {
    e.preventDefault();
    const lab: Lab = { id: crypto.randomUUID(), name: name.trim() || "My environment", plan, createdAt: Date.now(), status: "Running" };
    setLabs(old => [lab, ...old]);
    setName("");
  }

  function remaining(createdAt: number) {
    const ms = Math.max(0, DURATION - (Date.now() - createdAt));
    return `${Math.floor(ms / 60000)}m ${Math.floor((ms % 60000) / 1000)}s`;
  }

  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark"><Box size={21}/></span> FROSTYY <b>LABS</b></a>
        <div className="nav-right"><span className="status-dot"/> Systems operational <span className="avatar">F</span></div>
      </nav>

      <section className="hero">
        <div className="eyebrow"><Sparkles size={14}/> YOUR CLOUD WORKSPACE</div>
        <h1>Build. Test. <span>Deploy.</span></h1>
        <p>Spin up a temporary environment for your next idea.<br/>Simple, fast, and ready when you are.</p>
        <div className="hero-tags"><span><Zap size={14}/> Fast setup</span><span><ShieldCheck size={14}/> Isolated demo</span><span><Clock3 size={14}/> 60-minute sessions</span></div>
      </section>

      <section className="stats">
        <div className="stat"><span>ENVIRONMENTS</span><strong>{labs.length.toString().padStart(2, "0")}</strong><small><Activity size={13}/> Your workspace</small></div>
        <div className="stat"><span>ACTIVE SESSIONS</span><strong>{labs.filter(x => x.status === "Running").length.toString().padStart(2, "0")}</strong><small><span className="mini-dot"/> Currently running in demo</small></div>
        <div className="stat"><span>SESSION LIMIT</span><strong>60 <i>MIN</i></strong><small><Clock3 size={13}/> Automatic demo expiry</small></div>
      </section>

      <section className="content-grid">
        <div className="panel create-panel">
          <div className="panel-heading"><div><div className="eyebrow">GET STARTED</div><h2>Create environment</h2></div><span className="heading-icon"><Plus size={20}/></span></div>
          <form onSubmit={createLab}>
            <label>ENVIRONMENT NAME</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. My Minecraft project" maxLength={32}/>
            <label>SELECT TEMPLATE</label>
            <div className="plans">
              {["Starter", "Developer", "Performance"].map(p => <button type="button" key={p} onClick={() => setPlan(p)} className={`plan ${plan === p ? "selected" : ""}`}><span>{p === "Starter" ? <Box/> : p === "Developer" ? <Cpu/> : <Zap/>}</span><b>{p}</b><small>{p === "Starter" ? "Basic workspace" : p === "Developer" ? "Dev tools" : "More resources"}</small></button>)}
            </div>
            <button className="primary" type="submit"><Plus size={17}/> Create environment <ArrowUpRight size={17}/></button>
            <p className="fine-print">Demo mode: this creates a browser-side session record, not a real VPS.</p>
          </form>
        </div>

        <div className="panel info-panel">
          <div className="eyebrow">PLATFORM OVERVIEW</div><h2>Made for quick experiments.</h2>
          <p>Keep your projects organized and explore a clean cloud-workspace dashboard.</p>
          <div className="feature"><span><Cpu/></span><div><b>Flexible templates</b><small>Choose a workspace preset</small></div></div>
          <div className="feature"><span><HardDrive/></span><div><b>Simple management</b><small>View and remove demo sessions</small></div></div>
          <div className="feature"><span><Clock3/></span><div><b>Timed sessions</b><small>Demo timer expires after 60 minutes</small></div></div>
        </div>
      </section>

      <section className="panel sessions">
        <div className="panel-heading"><div><div className="eyebrow">YOUR WORKSPACE</div><h2>Recent environments</h2></div><span className="count">{labs.length} TOTAL</span></div>
        {!labs.length ? <div className="empty"><span><Server size={25}/></span><b>No environments yet</b><p>Create your first demo environment to see it here.</p></div> :
          <div className="lab-list">{labs.map(lab => <div className="lab-row" key={lab.id}><span className="lab-icon"><Server/></span><div className="lab-meta"><b>{lab.name}</b><small>{lab.plan} template · Created {new Date(lab.createdAt).toLocaleString()}</small></div><span className={`pill ${lab.status === "Running" ? "running" : "stopped"}`}>{lab.status}</span><span className="time"><Clock3 size={14}/>{lab.status === "Running" ? remaining(lab.createdAt) : "Expired"}</span><button className="delete" onClick={() => setLabs(old => old.filter(x => x.id !== lab.id))} aria-label="Delete session"><Trash2 size={17}/></button></div>)}</div>}
      </section>
      <footer><span>© 2026 FROSTYY LABS</span><span>POWERED BY <b>FROSTYY</b></span></footer>
    </main>
  );
}
