import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import { BRANDS, CONFIG, MAPS, OFFICE, PATRONS, TEAM, PROJECTS, img, href, waLink } from "./data.js";

export const Eq = () => null;

// Subtle text link with an arrow, used instead of boxed buttons
export const Go = ({ to, children, light, ext, ...p }) => (
  <a className={`go ${light ? "light" : ""}`} href={ext ? to : href(to)} {...(ext ? { target: "_blank", rel: "noopener" } : {})} {...p}>{children}<span aria-hidden="true">→</span></a>
);

export function Reveal({ as: T = "div", className = "", delay = 0, children, ...p }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!("IntersectionObserver" in window)) return el.classList.add("on");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("on"); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <T ref={ref} className={`rv ${className}`} style={{ "--d": `${delay}ms` }} {...p}>{children}</T>;
}

export const Head = ({ eyebrow, children, dark }) => <Reveal className={`head ${dark ? "dark" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{children}</h2></Reveal>;

// "Every *music*." words rise in one by one; *word* is set in gold italic
export const Kinetic = ({ text, start = 0 }) => <>{text.split(" ").map((w, i) => {
  const em = w.startsWith("*");
  return <span key={i}><span className="w"><span style={{ animationDelay: `${start + i * 90}ms` }}>{em ? <em>{w.replace(/\*/g, "")}</em> : w}</span></span>{" "}</span>;
})}</>;

export function Hero({ eyebrow, title, text, images, link, to, tall, children }) {
  const [i, setI] = useState(0);
  const ref = useRef(null);
  useEffect(() => { if (images.length < 2) return; const t = setInterval(() => setI((x) => (x + 1) % images.length), 6500); return () => clearInterval(t); }, [images.length]);
  const move = (e) => { const r = ref.current.getBoundingClientRect(); ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`); ref.current.style.setProperty("--my", `${e.clientY - r.top}px`); };
  return (
    <section ref={ref} onMouseMove={move} className={`hero ${tall ? "tall" : ""}`}>
      {images.map((n, k) => <i key={n + "-" + k} className={k === i ? "on" : ""} style={{ backgroundImage: `url('${img(n)}')` }} />)}
      <div className="spot" />
      <div className="hero-in">
        {eyebrow && <span className="eyebrow gold">{eyebrow}</span>}
        <h1><Kinetic text={title} start={250} /></h1>
        <p>{text}</p>
        {link && <Go to={to} light>{link}</Go>}
        {children}
      </div>
      {images.length > 1 && <div className="pager">{images.map((_, k) => <button key={k} aria-label={`Photo ${k + 1}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>}
    </section>
  );
}

export const Outline = ({ words }) => (
  <div className="outline" aria-hidden="true"><div>{[0, 1, 2, 3].flatMap((r) => words.map((w) => <span key={r + w}>{w}<b>✦</b></span>))}</div></div>
);

export const Gallery = ({ items, open }) => (
  <div className="masonry">
    {items.map((p, i) => (
      <button key={p.src + i} className="shot" onClick={() => open(items, i)} aria-label={`Open ${p.name}`}>
        <img src={p.src} alt={p.name} loading="lazy" /><span>{p.name}</span>
      </button>
    ))}
  </div>
);
export const projectItems = (filter) => PROJECTS.filter((p) => !filter || p.type === filter);

export const List = ({ items }) => (
  <div className="list">{items.map(([t, d], i) => <Reveal key={t} delay={i * 60}><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
);

// A client tile: event photo behind the name, brand logo on a small white plate when we have one
export const BrandTile = ({ b, n, big }) => (
  <a className={`tile ${big ? "big" : ""} ${b.cover ? "" : "nophoto"}`} href={href(`brand-${b.key}`)}>
    {b.cover && <i style={{ backgroundImage: `url('${b.cover}')` }} />}
    <small>{String(n + 1).padStart(2, "0")}</small>
    {b.logo && <span className="plate"><img src={b.logo} alt="" /></span>}
    <strong>{b.name}</strong>
    <em>{b.photos.length ? `${b.photos.length} photographs` : "View event"}<span>→</span></em>
  </a>
);

export function BrandWall() {
  const all = Object.values(BRANDS).filter((b) => b.photos.length);
  const col = (c) => { const mine = all.filter((_, i) => i % 2 === c); return [0, 1].flatMap((r) => mine.map((b) => ({ b, r }))); };
  return (
    <section className="brands">
      <Reveal className="brands-copy">
        <span className="eyebrow gold">Trusted by</span>
        <h2>Brands we’ve worked with</h2>
        <p>The Indian Air Force, Indian Oil, Panjab University, SJVN and more. Pick a name to step inside the event and see every photograph.</p>
        <div className="row"><Go to="clients" light>All clients</Go><Go to="contact" light>Let’s talk</Go></div>
      </Reveal>
      <div className="wall" role="list">
        {[0, 1].map((c) => (
          <div className="col" key={c}>
            {col(c).map(({ b, r }, k) => <div role="listitem" key={b.key + k} aria-hidden={r > 0 || undefined}><BrandTile b={b} n={b.i} /></div>)}
          </div>
        ))}
      </div>
    </section>
  );
}

// "Our valued patrons": logos from the brochure, two rows moving in opposite directions
export function Patrons() {
  const half = Math.ceil(PATRONS.length / 2);
  const rows = [PATRONS.slice(0, half), PATRONS.slice(half)];
  return (
    <section className="patrons">
      <Head eyebrow="Our valued patrons">The names behind our work</Head>
      {rows.map((r, k) => (
        <div className="prow" key={k}><div style={{ animationDirection: k ? "reverse" : "normal" }}>
          {[...r, ...r].map((p, i) => <span className="plogo" key={i}><img src={p.src} alt={i < r.length ? p.name : ""} loading="lazy" /></span>)}
        </div></div>
      ))}
    </section>
  );
}

const initials = (n) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");
export const TeamCard = ({ m, i = 0 }) => (
  <Reveal className="member" delay={i * 90}>
    <div className="mphoto">{m.photo ? <img src={m.photo} alt={m.name} loading="lazy" /> : <span>{initials(m.name)}</span>}</div>
    <h3>{m.name}</h3><span className="role">{m.role}</span>
    {m.bio && <p>{m.bio}</p>}
    {m.phone && <a className="ulink" href={`tel:${m.phone.replace(/[^+\d]/g, "")}`}>{m.phone}</a>}
  </Reveal>
);

// Office map: a real Google map with the address as the marker on the live site.
// Inside a preview frame (where embeds are blocked) it shows a pin card instead.
const PIN = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64" width="44" height="58"><path d="M24 2C12 2 3 11 3 23c0 16 21 39 21 39s21-23 21-39C45 11 36 2 24 2Z" fill="#c9a45c" stroke="#14110e" stroke-width="2"/><circle cx="24" cy="23" r="8" fill="#14110e"/></svg>');
function LeafMap() {
  const ref = useRef(null);
  useEffect(() => {
    const pos = [OFFICE.lat, OFFICE.lng];
    const m = L.map(ref.current, { scrollWheelZoom: false }).setView(pos, 16);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(m);
    const icon = L.icon({ iconUrl: PIN, iconSize: [44, 58], iconAnchor: [22, 56], popupAnchor: [0, -50] });
    L.marker(pos, { icon, title: "Gandharv Events" }).addTo(m).bindPopup("<b>Gandharv Events</b><br>S.C.O-51, Sector 47-C, Chandigarh").openPopup();
    return () => m.remove();
  }, []);
  return <div ref={ref} className="leaf" role="region" aria-label="Map of the Gandharv Events office, Sector 47-C, Chandigarh" />;
}

export function OfficeMap({ compact }) {
  return (
    <section className={`office ${compact ? "compact" : ""}`}>
      <Reveal className="office-info">
        <span className="eyebrow gold">Visit us</span>
        <h2>Our office in Sector 47</h2>
        <address>{OFFICE.lines.map((l) => <span key={l}>{l}</span>)}</address>
        <div className="maplinks">
          <a className="go light" href={MAPS.googleDir} target="_blank" rel="noopener">Directions in Google Maps<span aria-hidden="true">→</span></a>
          <a className="go light" href={MAPS.appleDir} target="_blank" rel="noopener">Directions in Apple Maps<span aria-hidden="true">→</span></a>
        </div>
        <p className="small">Call {CONFIG.phoneText} before you visit.</p>
      </Reveal>
      <Reveal className="map" delay={100}>
        <LeafMap />
        <a className="map-open" href={MAPS.google} target="_blank" rel="noopener">Open larger map ↗</a>
      </Reveal>
    </section>
  );
}

const WaIcon = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 2.2 17.7L1 23l5.4-1.4A11.8 11.8 0 0 0 20.5 3.5Zm-8.5 18a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.2.8.9-3.1-.2-.4a9.8 9.8 0 1 1 7.9 4.3Zm5.4-7.300c-.3-.1-1.700-.8-2-.9s-.5-.1-.7.1-.8.9-.9 1.100-.3.2-.6.1a8 8 0 0 1-4-3.500c-.3-.5.3-.5.8-1.500.1-.2 0-.4 0-.5l-.9-2.100c-.2-.5-.5-.5-.7-.5h-.6a1.200 1.200 0 0 0-.9.4 3.700 3.700 0 0 0-1.100 2.700 6.400 6.400 0 0 0 1.300 3.400 14.700 14.700 0 0 0 5.600 4.900c2.100.9 2.900.9 3.400.8a2.900 2.900 0 0 0 1.900-1.300 2.400 2.400 0 0 0 .2-1.300c-.1-.1-.3-.2-.6-.3Z" /></svg>;
export const WhatsApp = ({ className, id, children, icon, text }) => <a id={id} className={className} href={waLink(text)} target="_blank" rel="noopener" aria-label="Chat with Gandharv on WhatsApp">{icon && <WaIcon />}{children}</a>;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const lines = [`Hi Gandharv, I’m ${d.name}.`, `Event: ${d.category}${d.date ? ` on ${d.date}` : ""}${d.location ? ` in ${d.location}` : ""}.`, d.budget && `Budget: ${d.budget}`, d.message, `Phone: ${d.phone}`, `Email: ${d.email}`].filter(Boolean);
    const a = document.createElement("a"); a.href = waLink(lines.join("\n")); a.target = "_blank"; a.rel = "noopener"; a.click();
    setSent(true);
  }
  const f = (label, name, props = {}) => <label>{label}<input name={name} required {...props} /></label>;
  return (
    <form onSubmit={submit}>
      {f("Name", "name")}{f("Email", "email", { type: "email" })}
      {f("Phone", "phone", { type: "tel", pattern: "[0-9+\\(\\) \\-]{8,18}" })}
      <label>Event category<select name="category" required><option value="">Choose one</option><option>Social event</option><option>Commercial event</option></select></label>
      {f("Event date", "date", { type: "date", required: false })}{f("Location", "location", { required: false })}
      {f("Approximate budget (optional)", "budget", { required: false })}
      <label>Tell us about it<textarea name="message" rows="3" required /></label>
      <button className="go" type="submit">Send on WhatsApp<span aria-hidden="true">→</span></button>
      {sent && <p className="status" role="status">WhatsApp should have opened with your message ready to send.</p>}
    </form>
  );
}
