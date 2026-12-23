import { useEffect, useState } from "react";
import { Astro } from "./Astro";
import Social from "./Social";
import { calm, EMAIL } from "./data";
const ROLES = ["MERN Stack Developer", "Full Stack Developer", "Frontend Developer", "Backend Developer", "AI/ML Enthusiast"];
const CMD = { help: "about, skills, projects, resume, contact, clear", about: "BCA graduate, now pursuing an MCA in Agentic AI.", skills: "React, Node, Express, MongoDB, JavaScript, Python, SQL", projects: "Placement Portal, Full Stack Authentication App", resume: "Downloading resume...", contact: EMAIL };
const file = name => window.ASSETS?.[name] || import.meta.env.BASE_URL + name;

function Role() {
  const [t, setT] = useState(0);
  useEffect(() => { const id = setInterval(() => setT(v => v + 1), 90); return () => clearInterval(id); }, []);
  const i = Math.floor(t / 40) % ROLES.length;
  return <div id="role">{calm ? ROLES.join(", ") : ROLES[i].slice(0, t % 40) + "_"}</div>;
}

export default function Hero() {
  const [log, setLog] = useState("Welcome aboard. Type help and press Enter.\n");
  const run = e => {
    e.preventDefault();
    const c = e.target[0].value.trim().toLowerCase();
    e.target.reset();
    if (c === "clear") return setLog("");
    setLog(l => `${l}$ ${c}\n${Object.hasOwn(CMD, c) ? CMD[c] : "Unknown command. Type help."}\n`);
    if (c === "resume") document.querySelector("a[download]").click();
  };
  return (
    <section className="hero">
      <div>
        <p className="open"><span />Actively looking for MERN, full stack, frontend and backend developer roles</p>
        <div className="who"><img src={file("profile.jpg")} alt="Abhinav Srivastava" /><h1>Abhinav Srivastava</h1></div>
        <p>MERN stack, full stack, frontend and backend developer. AI/ML enthusiast and future AI/ML developer.</p>
        <Role />
        <div className="term" id="term">{log}</div>
        <form id="cmd" onSubmit={run}><input placeholder="$ type a command: help" aria-label="Terminal command" autoComplete="off" /></form>
        <p style={{ margin: "14px 0" }}><a className="btn solid" href={file("Abhinav_Resume.pdf")} download>Download resume</a><a className="btn" href="#contact">Hire me</a></p>
        <Social />
      </div>
      <div className="scene">
        <Astro className="astro" />
        <div className="cube" aria-hidden="true">
          {["React", "Node", "Express", "Mongo", "JS", "AI/ML"].map((n, i) => <b key={n} style={{ transform: `${["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"][i]} translateZ(60px)` }}>{n}</b>)}
        </div>
      </div>
    </section>
  );
}
