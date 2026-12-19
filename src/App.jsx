import { useEffect, useRef, useState } from "react";
import { BRANDS, NAV, CONFIG, href } from "./data.js";
import { BrandPage, PAGES } from "./pages.jsx";
import { Eq, WhatsApp } from "./components.jsx";

function Lightbox({ box, setBox }) {
  const ref = useRef(null);
  useEffect(() => { const d = ref.current; if (box && !d.open) d.showModal(); if (!box && d.open) d.close(); }, [box]);
  const go = (n) => setBox((b) => ({ ...b, i: (b.i + n + b.list.length) % b.list.length }));
  useEffect(() => {
    if (!box) return;
    const k = (e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [box]);
  const cur = box && box.list[box.i];
  return (
    <dialog ref={ref} onClose={() => setBox(null)} onClick={(e) => e.target === ref.current && setBox(null)}>
      {cur && <figure><img src={cur.src} alt={cur.name} /><figcaption>{cur.name} · {box.i + 1} / {box.list.length}</figcaption></figure>}
      <button className="lb x" aria-label="Close" onClick={() => setBox(null)}>×</button>
      {box && box.list.length > 1 && <><button className="lb prev" aria-label="Previous" onClick={() => go(-1)}>‹</button><button className="lb next" aria-label="Next" onClick={() => go(1)}>›</button></>}
    </dialog>
  );
}

export default function App({ page }) {
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  const [box, setBox] = useState(null);
  const [splash] = useState(() => { if (page !== "home") return false; try { if (sessionStorage.getItem("g-splash")) return false; sessionStorage.setItem("g-splash", "1"); } catch {} return true; });
  useEffect(() => { const sc = () => setSolid(scrollY > 40); addEventListener("scroll", sc, { passive: true }); sc(); return () => removeEventListener("scroll", sc); }, []);
  const brand = page.startsWith("brand-") && BRANDS[page.slice(6)];
  const Page = PAGES[page] || PAGES.home;
  const active = brand ? "clients" : page;
  return <>
    {splash && <div id="splash" aria-hidden="true"><img src="./images/logo.png" alt="" /></div>}
    <header className={`nav ${solid || menu || page !== "home" ? "solid" : ""}`}>
      <a className="logo" href={href("home")}><img src="./images/logo.png" alt="Gandharv: events, production, branding" /></a>
      <nav className={menu ? "open" : ""}>
        {NAV.map(([key, label]) => <a key={key} href={href(key)} aria-current={key === active ? "page" : undefined}>{label}</a>)}
        <a className="talk" href={href("contact")} aria-current={page === "contact" ? "page" : undefined}>Let’s talk</a>
      </nav>
      <button id="menu" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><span /><span /></button>
    </header>
    <main>{brand ? <BrandPage brand={brand} open={(list, i) => setBox({ list, i })} /> : <Page open={(list, i) => setBox({ list, i })} />}</main>
    <footer>
      <div className="foot-in">
        <div><img src="./images/logo.png" alt="Gandharv" /><p>Events | Production | Branding</p></div>
        <div className="foot-links">{NAV.map(([k, l]) => <a key={k} href={href(k)}>{l}</a>)}<a href={href("contact")}>Let’s talk</a></div>
        <div className="foot-contact"><a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noopener">WhatsApp {CONFIG.phoneText}</a><a href={CONFIG.instagram} target="_blank" rel="noopener">Instagram @gandharv_co</a></div>
      </div>
      <small>© 2026 Gandharv. All rights reserved.</small>
    </footer>
    <Lightbox box={box} setBox={setBox} />
    <WhatsApp id="wafloat" icon />
  </>;
}
