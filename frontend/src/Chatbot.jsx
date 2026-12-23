import { useEffect, useRef, useState } from "react";
import { Astro } from "./Astro";
import { BACKEND, EMAIL } from "./data";
const KB = [
  [/\b(skill|tech|stack|react|node|mongo)/i, "React.js, Node.js, Express.js, MongoDB, JavaScript, HTML/CSS, SQL, Python, REST APIs, JWT and Git."],
  [/\b(project|demo|portal|auth)/i, "Two deployed MERN apps: a Placement Portal and a Full Stack Authentication App."],
  [/\b(educat|study|degree|bca|mca|cgpa)/i, "BCA from United University (CGPA 7.66, 2026), now pursuing an MCA in Agentic AI."],
  [/\b(experience|intern|open source)/i, "GSSoC open source contributor and CodSoft web development intern."],
  [/\b(hire|contact|email|job|role)/i, `He is actively looking for developer roles. Use the enquiry form or email ${EMAIL}.`]
];
export default function Chatbot() {
  const [open, setOpen] = useState(false), [mini, setMini] = useState(false);
  const [msgs, setMsgs] = useState([{ text: "Hi, I'm Ryno, Abhinav's portfolio assistant." }]);
  const list = useRef();
  useEffect(() => { if (list.current) list.current.scrollTop = 1e6; }, [msgs, open, mini]);
  useEffect(() => {
    const esc = e => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc); return () => removeEventListener("keydown", esc);
  }, []);
  const ask = async q => {
    setMsgs(m => [...m, { text: q, me: true }]);
    let reply = KB.find(([re]) => re.test(q))?.[1] || "I don't know that one. Please use the enquiry form.";
    if (BACKEND) try {
      const r = await fetch(BACKEND + "/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }), signal: AbortSignal.timeout(20000) });
      reply = (await r.json()).reply || reply;
    } catch { /* keep the offline answer */ }
    setMsgs(m => [...m, { text: reply }]);
  };
  const submit = e => { e.preventDefault(); const q = e.target[0].value.trim(); if (q) ask(q); e.target.reset(); };
  return (
    <>
      <div id="chat" className={`${open ? "open" : ""} ${mini ? "mini" : ""}`} role="dialog" aria-label="Ask Ryno">
        <div className="head"><Astro width="34" height="34" />Ask Ryno
          <button id="min" onClick={() => setMini(!mini)} aria-label={mini ? "Expand" : "Minimize"}>{mini ? "□" : "−"}</button>
          <button onClick={() => { setOpen(false); setMini(false); }} aria-label="Close">×</button>
        </div>
        <div id="msgs" ref={list}>{msgs.map((m, i) => <div key={i} className={"m" + (m.me ? " u" : "")}>{m.text}</div>)}</div>
        <div className="chips">{["Skills", "Projects", "Education", "Hire"].map(c => <button key={c} onClick={() => ask(c)}>{c}</button>)}</div>
        <form onSubmit={submit}><input placeholder="Ask about Abhinav" autoComplete="off" /></form>
      </div>
      <button className="btn" id="fab" title="Ask Ryno" aria-label="Ask Ryno" onClick={() => { if (mini) setMini(false); else setOpen(!open); }}><Astro width="100%" height="100%" /></button>
    </>
  );
}
