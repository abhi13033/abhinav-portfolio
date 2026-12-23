import { useEffect, useRef } from "react";
import { JOURNEY } from "./data";
export default function Journey() {
  const ref = useRef();
  useEffect(() => {
    let last = scrollY;
    const fly = () => {
      const log = ref.current, ship = log.firstChild, box = log.getBoundingClientRect();
      const end = scrollY + innerHeight >= document.body.scrollHeight - 5;
      const y = end ? box.height - 38 : Math.max(0, Math.min(box.height - 38, innerHeight * 0.55 - box.top));
      ship.style.top = y + "px";
      if (scrollY !== last) ship.classList.toggle("up", scrollY < last);
      last = scrollY;
      log.querySelectorAll(":scope>div").forEach(d => d.classList.toggle("passed", d.offsetTop <= y + 20));
    };
    addEventListener("scroll", fly); fly();
    return () => removeEventListener("scroll", fly);
  }, []);
  return (
    <section id="journey" className="rv">
      <h2>Journey</h2>
      <div className="log" ref={ref}>
        <span className="ship" aria-hidden="true"><i>🚀</i></span>
        {JOURNEY.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </section>
  );
}
