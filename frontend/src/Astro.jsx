export const AstroSymbol = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}><symbol id="astro" viewBox="0 0 120 140">
<rect x="28" y="70" width="64" height="48" rx="20" fill="#dfe6ff"/><rect x="14" y="76" width="18" height="36" rx="9" fill="#c3cbee" transform="rotate(20 23 80)"/><rect x="88" y="76" width="18" height="36" rx="9" fill="#c3cbee" transform="rotate(-35 97 80)"/>
<rect x="38" y="108" width="17" height="28" rx="8" fill="#c3cbee"/><rect x="65" y="108" width="17" height="28" rx="8" fill="#c3cbee"/>
<circle cx="60" cy="44" r="40" fill="#eef2ff"/><rect x="31" y="24" width="58" height="40" rx="20" fill="#1b1650"/><path d="M40 38q6-10 20-9" stroke="#7ee7ff" strokeWidth="4" fill="none" strokeLinecap="round"/><circle cx="76" cy="50" r="3" fill="#ffc15e"/>
<rect x="45" y="88" width="30" height="16" rx="4" fill="#37317a"/><circle cx="53" cy="96" r="3" fill="#ffc15e"/><circle cx="65" cy="96" r="3" fill="#7ee7ff"/></symbol></svg>
);
export const Astro = props => <svg viewBox="0 0 120 140" {...props}><use href="#astro" /></svg>;
