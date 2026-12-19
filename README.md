# Gandharv Events (React + Vite, multi-page)

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # static site in dist/

Every page is its own HTML file (index, about, social, commercial, new, work, clients, team, contact, one per client).

- WhatsApp number and emails: `CONFIG` in `src/data.js`. Office address and map: `OFFICE` in `src/data.js`
- Clients/events: `src/brands.json` + photos in `src/brands/<key>/` (optional `logo.png`). SBI, Kotak and Taj have no photos yet
- Team: `src/team.json` + photos in `src/team/` named like the person (ramesh-sharma.jpg)
- What's new photos: `src/new/photo-booth/`, `src/new/haryana-day/`
- Patron logos: `src/patrons/` (cropped from the brochure)
