// Writes one real HTML file per page (index.html, about.html, brand-sbi.html ...).
// Runs automatically before dev and build. Add a client in src/brands.json and it gets its own page.
import { readFileSync, writeFileSync } from "node:fs";
const brands = JSON.parse(readFileSync(new URL("../src/brands.json", import.meta.url)));
const pages = {
  index: ["home", "Gandharv | Events, Production, Branding"],
  about: ["about", "About | Gandharv"],
  social: ["social", "Social events | Gandharv"],
  commercial: ["commercial", "Commercial events | Gandharv"],
  new: ["new", "What's new | Gandharv"],
  team: ["team", "Our team | Gandharv"],
  work: ["work", "Our work | Gandharv"],
  clients: ["clients", "Clients | Gandharv"],
  contact: ["contact", "Let's talk | Gandharv"],
  ...Object.fromEntries(brands.map(([k, n]) => [`brand-${k}`, [`brand-${k}`, `${n} | Gandharv`]])),
};
for (const [file, [page, title]] of Object.entries(pages)) {
  writeFileSync(new URL(`../${file}.html`, import.meta.url), `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title.replace("'", "’")}</title>
<meta name="description" content="Gandharv: events, production and branding for celebrations and brands.">
<meta name="theme-color" content="#14110e">
<link rel="icon" href="./images/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500;1,600&family=Jost:wght@300;400;500;600&family=Josefin+Sans:wght@400;600;700&display=swap" rel="stylesheet">
</head><body data-page="${page}"><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>
`);
}
console.log(`Generated ${Object.keys(pages).length} pages`);
