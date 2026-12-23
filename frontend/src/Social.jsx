import { EMAIL } from "./data";
const LINKS = [
  ["Email", "fa-solid fa-envelope", `mailto:${EMAIL}`],
  ["WhatsApp", "fa-brands fa-whatsapp", "https://wa.me/919140492321?text=" + encodeURIComponent("Hi Abhinav, I saw your portfolio and would like to connect with you.")],
  ["LinkedIn", "fa-brands fa-linkedin-in", "https://linkedin.com/in/abhinav-srivastava0305"],
  ["GitHub", "fa-brands fa-github", "https://github.com/abhi13033"]
];
export default () => <div className="social">{LINKS.map(([n, i, u]) => <a key={n} href={u} title={n} aria-label={n} target="_blank" rel="noopener"><i className={i} /></a>)}</div>;
