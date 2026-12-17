// EDIT: WhatsApp number (country code, digits only) and form service URL
export const CONFIG = { whatsapp: "", endpoint: "" };
export const img = (n) => `./images/${n}.jpg`;
// EDIT: add event photos, and optionally a logo file, for each brand
export const BRANDS = {
  "indian-oil": { name: "Indian Oil", photos: [], logo: "" },
  "air-force": { name: "Indian Air Force", photos: [], logo: "" },
  sbi: { name: "SBI", photos: [], logo: "" },
  kotak: { name: "Kotak", photos: [], logo: "" },
  omaxe: { name: "Omaxe New Chandigarh", photos: [], logo: "" },
  taj: { name: "Taj", photos: [], logo: "" },
};
export const PROJECTS = [
  ["Social", "Chandelier ballroom", 460], ["Social", "Floral table and light canopy", 400],
  ["Social", "Pampas and candlelight", 440], ["Social", "Floral walkway", 480],
  ["Commercial", "Cultural photo corner", 420], ["Commercial", "Delegate gathering", 400],
].map(([type, name, height], i) => ({ type, name, height, src: img(i + 1) }));
export const STEPS = [["Discover","We listen to the occasion, the guests and the budget."],["Design","One idea guides decor, light, sound and flow."],["Plan","Vendors, timelines and roles, settled early."],["Produce","Fabrication, styling and technical set-up."],["Execute","We run the day so you can be in it."]];
export const NAV = { home: "Home", about: "About", social: "Social events", commercial: "Commercial events", work: "Our work", contact: "Let’s talk" };
