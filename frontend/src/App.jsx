import { useRef } from "react";
import { AstroSymbol } from "./Astro";
import Space from "./Space";
import Hero from "./Hero";
import Journey from "./Journey";
import Contact from "./Contact";
import Chatbot from "./Chatbot";
import useEffects from "./effects";
import { SKILLS, PROJECTS, EMAIL, calm } from "./data";

export default function App() {
  const bar = useRef(), rocket = useRef();
  useEffects(bar, rocket);
  return (
    <>
      <AstroSymbol /><div id="bar" ref={bar} /><Space />
      <nav><b>&lt;Abhinav /&gt;</b>{["About", "Skills", "Projects", "Journey", "Contact"].map(n => <a key={n} href={"#" + n.toLowerCase()}>{n}</a>)}</nav>
      <Hero />
      <section id="about" className="rv"><h2>About me</h2><p>I'm a BCA graduate who builds full stack web apps with React, Node.js, Express and MongoDB. I'm now pursuing an MCA in Agentic AI, learning AI/ML, and looking for a developer role where I can contribute and grow.</p></section>
      <section id="skills" className="rv"><h2>Skills</h2><div className="grid">
        {Object.entries(SKILLS).map(([k, v]) => <div className="card" key={k}><h3>{k}</h3><p className="tags">{v.map(s => <span key={s}>{s}</span>)}</p></div>)}
      </div></section>
      <section id="projects" className="rv"><h2>Projects</h2><div className="grid">
        {PROJECTS.map(p => <div className="card" key={p.name}><h3>{p.name}</h3><p>{p.text}</p><p className="tags"><span>MERN</span><span>JWT</span><span>Vercel + Render</span></p><a href={p.demo} target="_blank">Live demo</a> | <a href={p.code} target="_blank">Code</a></div>)}
      </div></section>
      <Journey />
      <Contact />
      <footer>© {new Date().getFullYear()} Abhinav Srivastava. All rights reserved.<br /><a href={"mailto:" + EMAIL}>{EMAIL}</a></footer>
      <button id="top" ref={rocket} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" })}>🚀</button>
      <Chatbot />
    </>
  );
}
