import { useEffect } from "react";
import { BACKEND, calm } from "./data";
export default function useEffects(bar, rocket) {
  useEffect(() => {
    if (BACKEND) fetch(BACKEND + "/api/health").catch(() => {});
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("on")), { threshold: 0.08 });
    document.querySelectorAll(".rv").forEach(e => io.observe(e));

    // 3D card tilt
    const cards = calm ? [] : [...document.querySelectorAll(".card")];
    cards.forEach(c => {
      c.onmousemove = e => { const r = c.getBoundingClientRect(); c.style.transform = `perspective(700px) rotateY(${(e.clientX - r.left - r.width / 2) / 14}deg) rotateX(${-(e.clientY - r.top - r.height / 2) / 14}deg) scale(1.03)`; };
      c.onmouseleave = () => { c.style.transform = ""; };
    });

    const scroll = () => {
      bar.current.style.width = (scrollY / (document.body.scrollHeight - innerHeight)) * 100 + "%";
      rocket.current.classList.toggle("show", scrollY > 500);
    };
    addEventListener("scroll", scroll);
    return () => { io.disconnect(); removeEventListener("scroll", scroll); };
  }, []);
}
