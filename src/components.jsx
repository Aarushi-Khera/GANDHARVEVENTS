import { useEffect, useRef, useState } from "react";
import { BRANDS, CONFIG, PROJECTS, img } from "./data.js";

export const Cta = ({ to = "contact", children }) => <a className="link cta" href={`#${to}`}>{children}</a>;

export function Section({ className = "", children }) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && e.target.classList.add("on"));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <section ref={ref} className={`rv ${className}`}>{children}</section>;
}

export const Photo = ({ src, name, height = 380, open }) => (
  <button className="ph" style={{ minHeight: height, backgroundImage: `url('${src}')` }} onClick={() => open(src)}>{name}</button>
);

export const Gallery = ({ filter, open }) => (
  <div className="grid">
    {PROJECTS.filter((p) => !filter || p.type === filter).map((p) => <Photo key={p.name} {...p} open={open} />)}
  </div>
);

export const List = ({ items }) => (
  <div className="list">{items.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
);

export const Hero = ({ title, text, images, cta, to }) => (
  <section className="hero">
    {images.map((n) => <i key={n} style={{ backgroundImage: `url('${img(n)}')` }} />)}
    <h1>{title}</h1><p>{text}</p><Cta to={to}>{cta}</Cta>
  </section>
);

export function BrandWall() {
  const all = Object.entries(BRANDS);
  return (
    <section className="brands">
      <div><h2>Brands we’ve worked with<span>Step inside their events</span></h2><p>Choose a name to see the photographs.</p><Cta>Let’s talk</Cta></div>
      <div className="wall">
        {[0, 1].map((c) => (
          <div className="col" key={c}>
            {[0, 1, 2, 3].flatMap((r) => all.filter((_, i) => i % 2 === c).map(([key, b]) => (
              <a key={key + r} className="big" href={`#brand-${key}`} tabIndex={r ? -1 : 0} aria-hidden={r > 0}>
                {b.logo ? <img src={b.logo} alt={b.name} /> : b.name}
              </a>
            )))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhatsApp({ className, id, children }) {
  const [soon, setSoon] = useState(false);
  if (CONFIG.whatsapp) {
    const text = encodeURIComponent("Hi Gandharv, I’d like to discuss an event.");
    return <a id={id} className={className} href={`https://wa.me/${CONFIG.whatsapp}?text=${text}`} target="_blank" rel="noopener">{children}</a>;
  }
  return <button id={id} className={className} onClick={() => setSoon(true)}>{soon ? "WhatsApp number coming soon" : children}</button>;
}

export function ContactForm() {
  const [status, setStatus] = useState("");
  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    if (!CONFIG.endpoint) return setStatus("Not sent: online enquiries aren’t connected yet. Please message @gandharv_co on Instagram.");
    setStatus("Sending…");
    try {
      const r = await fetch(CONFIG.endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      form.reset();
      setStatus("Enquiry sent.");
    } catch { setStatus("Not sent. Please try again."); }
  }
  const field = (label, name, props = {}) => <label>{label}<input name={name} required {...props} /></label>;
  return (
    <form onSubmit={submit}>
      {field("Name", "name")}{field("Email", "email", { type: "email" })}
      {field("Phone", "phone", { type: "tel", pattern: "[0-9+\\(\\) \\-]{8,18}" })}
      <label>Event category<select name="category" required><option value="">Choose one</option><option>Social</option><option>Commercial</option></select></label>
      {field("Event date", "date", { type: "date" })}{field("Location", "location")}
      {field("Approximate budget (optional)", "budget", { required: false })}
      <label>Message<textarea name="message" rows="3" required /></label>
      <button className="link cta">Send enquiry</button><p role="status">{status}</p>
    </form>
  );
}
