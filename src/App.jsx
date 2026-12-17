import { useEffect, useRef, useState } from "react";
import { BRANDS, NAV } from "./data.js";
import { BrandPage, PAGES } from "./pages.jsx";
import { WhatsApp } from "./components.jsx";

export default function App() {
  const [hash, setHash] = useState(location.hash.slice(1));
  const [menu, setMenu] = useState(false);
  const [photo, setPhoto] = useState("");
  const dialog = useRef(null);
  useEffect(() => {
    const change = () => { setHash(location.hash.slice(1)); setMenu(false); scrollTo(0, 0); };
    addEventListener("hashchange", change);
    return () => removeEventListener("hashchange", change);
  }, []);
  const open = (src) => { setPhoto(src); dialog.current.showModal(); };
  const brand = hash.startsWith("brand-") && BRANDS[hash.slice(6)];
  const route = PAGES[hash] ? hash : "home";
  const Page = PAGES[route];
  return <>
    <div id="splash" aria-hidden="true"><img src="./images/logo.png" alt="" /><span>Events | Production | Branding</span></div>
    <nav>
      <a className="logo" href="#home"><img src="./images/logo.png" alt="Gandharv: events, production, branding" /></a>
      <button className="link" id="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
      <div id="links" className={menu ? "open" : ""}>
        {Object.entries(NAV).map(([key, label]) => <a key={key} href={`#${key}`} aria-current={!brand && key === route ? "page" : undefined}>{label}</a>)}
      </div>
    </nav>
    <main key={hash}>{brand ? <BrandPage brand={brand} open={open} /> : <Page open={open} />}</main>
    <footer><p>Gandharv. Events, production, branding.<br /><a href="https://www.instagram.com/gandharv_co/" target="_blank" rel="noopener">Instagram: @gandharv_co</a></p></footer>
    <dialog ref={dialog}>
      <div className="ph" id="big" style={{ backgroundImage: photo ? `url('${photo}')` : "none" }} />
      <form method="dialog"><button className="link">Close</button></form>
    </dialog>
    <WhatsApp id="wafloat">WhatsApp us</WhatsApp>
  </>;
}
