import BRAND_LIST from "./brands.json";
import TEAM_LIST from "./team.json";
import PATRON_LIST from "./patrons.json";
// EDIT: WhatsApp number (country code + number, digits only)
export const CONFIG = {
  whatsapp: "918901184305", phoneText: "+91 89011 84305", instagram: "https://www.instagram.com/gandharv_co/",
  emails: ["info.gandharvevents@gmail.com", "gandharv.music@gmail.com"], website: "www.gandharvevents.com",
};
// Head office (from the company brochure)
export const OFFICE = {
  name: "Gandharv Events, Head Office",
  lines: ["S.C.O-51, Ground Floor", "Sector 47-C", "Chandigarh 160047"],
  lat: 30.7005, lng: 76.7465, query: "S.C.O 51, Sector 47C, Chandigarh 160047",
};
const q = encodeURIComponent(OFFICE.query);
export const MAPS = {
  embed: `https://www.google.com/maps?q=${q}&z=16&output=embed`,
  google: `https://www.google.com/maps/search/?api=1&query=${q}`,
  googleDir: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  apple: `https://maps.apple.com/?q=${encodeURIComponent("Gandharv Events")}&address=${q}`,
  appleDir: `https://maps.apple.com/?daddr=${q}&dirflg=d`,
};
export const img = (n) => `./images/${n}.jpg`;
export const href = (k) => (k === "home" ? "index.html" : `${k}.html`);
export const waLink = (text = "Hi Gandharv, I’d like to discuss an event.") => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

// ---- Clients and events ------------------------------------------------------
// Add one: add a line in src/brands.json, drop photos in src/brands/<key>/ (optional logo.png).
const folder = (root, files, key) => Object.entries(files).filter(([p]) => p.startsWith(`./${root}/${key}/`)).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
const brandFiles = import.meta.glob("./brands/*/*.{jpg,jpeg,png,webp,svg,JPG,PNG}", { eager: true, query: "?url", import: "default" });
export const BRANDS = Object.fromEntries(BRAND_LIST.map(([key, name, kind, sub, text, rows], i) => {
  const mine = folder("brands", brandFiles, key);
  const logo = mine.find(([p]) => /\/logo\.[a-z]+$/i.test(p));
  const photos = mine.filter(([p]) => !/\/logo\.[a-z]+$/i.test(p)).map(([, u]) => u);
  return [key, { key, name, kind, sub, text, rows: rows || [], i, logo: logo ? logo[1] : "", photos, cover: photos[0] || "" }];
}));

// ---- Patron logos (from the brochure) ---------------------------------------
const patronFiles = import.meta.glob("./patrons/*.png", { eager: true, query: "?url", import: "default" });
export const PATRONS = PATRON_LIST.map(([id, name]) => ({ name, src: patronFiles[`./patrons/${id}.png`] }));

// ---- Team --------------------------------------------------------------------
const teamFiles = import.meta.glob("./team/*.{jpg,jpeg,png,webp}", { eager: true, query: "?url", import: "default" });
export const TEAM = TEAM_LIST.map((m) => {
  const slug = m.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const f = Object.entries(teamFiles).find(([p]) => p.includes(`/${slug}.`));
  return { ...m, photo: f ? f[1] : "" };
});

// ---- What's new --------------------------------------------------------------
const newFiles = import.meta.glob("./new/*/*.{jpg,jpeg,png,webp,JPG,PNG}", { eager: true, query: "?url", import: "default" });
export const NEWS = [
  { key: "photo-booth", kind: "Social event", title: "The photo booth took over the night.", cover: 3,
    text: "At our latest social event we added a photo booth, and the dance floor was not the only place with a queue. Guests walked away with a picture and a story from the night. New ideas like this are how we keep every celebration from feeling like the last one." },
  { key: "haryana-day", kind: "Commercial event", title: "Haryana Day, with a whole new vibe.", cover: 5,
    text: "For Haryana Day we left the usual corporate script behind. Folk culture, a photo corner and a stage built around identity turned a company gathering into a celebration people wanted to be part of." },
].map((n) => { const p = folder("new", newFiles, n.key).map(([, u]) => u); return { ...n, photos: p, coverSrc: p[0] || img(n.cover) }; });

export const PROJECTS = [
  ["Social", "Chandelier ballroom", 1], ["Social", "Floral table and light canopy", 2],
  ["Social", "Pampas and candlelight", 3], ["Social", "Floral walkway", 4],
  ["Commercial", "Cultural photo corner", 5], ["Commercial", "Delegate gathering", 6],
].map(([type, name, n]) => ({ type, name, src: img(n) }));
// Commercial work from the brochure: first photos of each event
export const EVENT_PHOTOS = Object.values(BRANDS).filter((b) => b.photos.length).flatMap((b) => b.photos.slice(0, 2).map((src) => ({ type: "Commercial", name: b.name, src })));
export const NAV = [["about", "About"], ["social", "Social events"], ["commercial", "Commercial events"], ["new", "What’s new"], ["work", "Our work"], ["clients", "Clients"], ["team", "Team"]];
