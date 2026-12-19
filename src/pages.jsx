import { useState } from "react";
import { BRANDS, CONFIG, EVENT_PHOTOS, NEWS, PROJECTS, TEAM, img, href } from "./data.js";
import { BrandTile, BrandWall, ContactForm, Eq, Go, Gallery, Head, Hero, List, OfficeMap, Outline, Patrons, Reveal, TeamCard, WhatsApp, projectItems } from "./components.jsx";

const Closing = ({ title, link, to = "contact" }) => <section className="closing"><Reveal><h2>{title}</h2><Go to={to}>{link}</Go></Reveal></section>;
const Sec = ({ children, className = "" }) => <section className={`sec ${className}`}>{children}</section>;
const PageTop = ({ eyebrow, title, children, bg }) => (
  <header className="pagetop">{bg && <i style={{ backgroundImage: `url('${bg}')` }} />}<div><span className="eyebrow gold">{eyebrow}</span><h1>{title}</h1>{children}</div></header>
);

const CAPS = ["Event management", "Sports activities", "Exhibitions", "Live shows", "Logistics", "Hospitality", "Regulatory compliance"];
const FACTS = [["2009", "Working with the Indian Air Force since"], ["2008", "Managing Panjab University convocations since"], ["10,000", "guests at the Omaxe New Chandigarh celebration"], ["3,000", "participants at International Yoga Day, Sector 17"]];

const Organize = () => (
  <Sec className="organize">
    <Head eyebrow="We organize">One agency, under one roof</Head>
    <div className="org-grid">
      <Reveal><p className="lead">We are a multidisciplinary agency offering integrated services across event management, sports, exhibitions, live shows, logistics and hospitality, with regulatory compliance handled too. One unified team plans, coordinates and executes, so every project is managed with precision from concept to completion.</p>
        <ul className="caps">{CAPS.map((c) => <li key={c}>{c}</li>)}</ul></Reveal>
      <Reveal delay={120} className="net"><span className="eyebrow">Network</span><p>Links in all the major towns and cities across India and overseas, so we can take an event wherever it needs to happen.</p></Reveal>
    </div>
  </Sec>
);
const Facts = () => <section className="facts">{FACTS.map(([n, t], i) => <Reveal key={n} delay={i * 80}><b>{n}</b><span>{t}</span></Reveal>)}</section>;

const FreshCards = () => (
  <div className="fresh">
    {NEWS.map((n, i) => (
      <Reveal as="a" href={href("new")} key={n.key} className="fcard" delay={i * 110}>
        <i style={{ backgroundImage: `url('${n.coverSrc}')` }} />
        <span className="tag">{n.kind}</span><h3>{n.title}</h3><span className="more">Read the story →</span>
      </Reveal>))}
  </div>
);

const TeamTeaser = () => (
  <Sec className="teamtease">
    <Head eyebrow="My team">The people behind the stage</Head>
    <div className="team-row">{TEAM.map((m, i) => <TeamCard key={m.name} m={m} i={i} />)}
      <Reveal delay={120} className="team-note"><p>Our people come from hospitality, event management, call centres and marketing. That mix is why a Gandharv event runs on time and still feels personal.</p><Go to="team">Meet the team</Go></Reveal></div>
  </Sec>
);

const Home = ({ open }) => <>
  <Hero tall eyebrow="Events | Production | Branding" title="Every celebration has its own *music.*" text="Gandharv Events, based in Chandigarh, designs and produces events for celebrations, institutions and brands. We deliver more than we promise." images={[1, 2, 4]} link="See our clients" to="clients">
  </Hero>
  <Outline words={["Events", "Production", "Branding"]} />
  <Organize />
  <Facts />
  <section className="ribbon-sec">
    <Head dark eyebrow="Recent work">Rooms people remember</Head>
    <div className="ribbon"><div>{[...PROJECTS, ...PROJECTS].map((p, i) => <button key={i} className="arch" onClick={() => open(PROJECTS.map(({ src, name }) => ({ src, name })), i % PROJECTS.length)} style={{ backgroundImage: `url('${p.src}')` }}><span>{p.name}</span></button>)}</div></div>
  </section>
  <BrandWall />
  <Patrons />
  <Sec><Head eyebrow="Fresh off the stage">New ideas, every event</Head><FreshCards /></Sec>
  <TeamTeaser />
  <OfficeMap compact />
  <Closing title="Let’s make some noise." link="Let’s talk" />
</>;

const PILLARS = [["Events", "Celebrations, conferences, launches and sports, designed and run end to end."], ["Production", "Stage, sound, light, fabrication and power, built to the design."], ["Branding", "Stage and venue branding, indoor and outdoor, from stadiums to convocation halls."]];
const About = ({ open }) => <>
  <Hero eyebrow="About Gandharv" title="We deliver more than we *promise.*" text="The event management company from Chandigarh that clients stay with." images={[2, 1, 3]} />
  <Sec className="split2">
    <Reveal><span className="eyebrow">Our name</span><h2>The celestial musicians of Indian tradition</h2></Reveal>
    <Reveal delay={100}>
      <p className="lead">In Indian tradition, the Gandharvas are the musicians who play at the gatherings of the gods. We took the name because a good event works the same way: every element keeps time with the others.</p>
      <p>Gandharv Events has always aimed at exceeding clients’ expectations. That is the reason our clients have stayed with us for all types of activities, from a presentation at an air force station to a concert for thousands. Our team brings experience from hospitality, event management, call centres and marketing.</p>
    </Reveal>
  </Sec>
  <section className="pillars">{PILLARS.map(([t, d], i) => <Reveal key={t} className="pillar" delay={i * 90}><h3>{t}</h3><p>{d}</p></Reveal>)}</section>
  <Organize />
  <Facts />
  <Sec><Head eyebrow="A look inside">Selected moments</Head><Gallery items={PROJECTS} open={open} /></Sec>
  <Closing title="Tell us about your occasion." link="Let’s talk" />
</>;

const Social = ({ open }) => <>
  <Hero eyebrow="Social events" title="For the days you’ll *retell* for years." text="Celebrations designed around your people and your rituals." images={[4, 2, 3]} link="Plan your celebration" to="contact" />
  <Sec><Head eyebrow="Celebrations we design">Made personal</Head>
    <List items={[["Weddings and engagements", "Ceremonies, sangeet and receptions."], ["Anniversaries and birthdays", "Milestones marked with personality."], ["Private gatherings", "Smaller rooms, closer detail."], ["Fresh touches", "Like the photo booth from our latest event."]]} />
    <p className="after"><Go to="new">See what’s new</Go></p></Sec>
  <Sec className="flush"><Gallery items={projectItems("Social")} open={open} /></Sec>
  <Closing title="Planning a celebration?" link="Plan your celebration" />
</>;

const Commercial = ({ open }) => <>
  <Hero eyebrow="Commercial events" title="Make the room take *notice.*" text="Launches, conferences, award nights, sports and live shows, produced to run on time." images={[6, 5, 1]} link="Discuss your next event" to="contact" />
  <Sec><Head eyebrow="What we produce">Built for the brief</Head>
    <List items={[["Launches and inaugurations", "From the Rafale aircraft to XP100, with ceremonies built to the occasion."], ["Conferences and conclaves", "Stage, screens, sound and delegate flow."], ["Sports and live shows", "Hockey India League, Gully Cricket League, concerts and award nights."], ["Exhibitions and expos", "Octanorm stalls, pre-fabricated stalls and branding."], ["Branding and fabrication", "Indoor and outdoor, including IPL at the PCA Stadium, Mohali."]]} /></Sec>
  <BrandWall />
  <Sec><Gallery items={[...projectItems("Commercial"), ...EVENT_PHOTOS.slice(0, 15)]} open={open} /></Sec>
  <Closing title="Have a date in mind?" link="Discuss your next event" />
</>;

const New = ({ open }) => <>
  <PageTop eyebrow="What’s new" title="Fresh off the stage." bg={img(5)}><p>We don’t repeat ourselves. Here is what we tried at our latest events.</p></PageTop>
  {NEWS.map((n, i) => {
    const items = (n.photos.length ? n.photos : [n.coverSrc]).map((src, k) => ({ src, name: `${n.title} ${k + 1}` }));
    return (
      <section className={`story ${i % 2 ? "flip" : ""}`} key={n.key}>
        <Reveal className="story-img"><button onClick={() => open(items, 0)} aria-label="Open photos" style={{ backgroundImage: `url('${n.coverSrc}')` }} /></Reveal>
        <Reveal className="story-copy" delay={120}>
          <span className="tag">{n.kind}</span><h2>{n.title}</h2><p>{n.text}</p>
          {!n.photos.length && <small className="note">Sample photo. Add this event’s pictures to <code>src/new/{n.key}/</code>.</small>}
        </Reveal>
        {n.photos.length > 1 && <div className="story-grid"><Gallery items={items} open={open} /></div>}
      </section>);
  })}
  <Closing title="What should we try at yours?" link="Let’s talk" />
</>;

function Work({ open }) {
  const [filter, setFilter] = useState("All");
  const all = [...PROJECTS.map(({ type, name, src }) => ({ type, name, src })), ...EVENT_PHOTOS];
  const items = all.filter((p) => filter === "All" || p.type === filter);
  return <>
    <PageTop eyebrow="Portfolio" title="Our work" bg={img(1)} />
    <Sec className="flush">
      <div className="filters">{["All", "Social", "Commercial"].map((f) => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}</div>
      <Gallery items={items} open={open} />
    </Sec>
    <BrandWall />
  </>;
}

const Clients = () => {
  const list = Object.values(BRANDS);
  return <>
    <PageTop eyebrow="Clients and events" title="Brands we’ve worked with" bg={img(6)}><p>Choose a name to see the photographs and the details of that event.</p></PageTop>
    <Sec className="flush"><div className="client-grid">{list.map((b) => <BrandTile key={b.key} b={b} n={b.i} big />)}</div></Sec>
    <Patrons />
    <Closing title="Want your brand on this wall?" link="Let’s talk" />
  </>;
};

const Team = () => <>
  <PageTop eyebrow="My team" title="The people behind the stage." bg={img(2)}><p>Experience from hospitality, event management, call centres and marketing, working as one team.</p></PageTop>
  <Sec className="flush"><div className="team-grid">{TEAM.map((m, i) => <TeamCard key={m.name} m={m} i={i} />)}</div>
    <p className="note">To add people, edit <code>src/team.json</code> and put each photo in <code>src/team/</code>, named like the person (for example <code>ramesh-sharma.jpg</code>).</p></Sec>
  <Closing title="Come and meet us." link="Find our office" to="contact" />
</>;

const Contact = () => <>
  <PageTop eyebrow="Contact" title="Let’s talk." bg={img(2)} />
  <Sec className="flush"><div className="split">
    <Reveal>
      <p className="lead">Share the occasion, date and place. We’ll come back with ideas, not a brochure.</p>
      <p className="gap"><WhatsApp className="go" icon>Chat on WhatsApp<span aria-hidden="true">→</span></WhatsApp></p>
      <p className="phone">{CONFIG.phoneText}</p>
      <p className="who">Ramesh Sharma, Founder & CEO: <a className="ulink" href="tel:+919814567016">+91 98145 67016</a></p>
      <p>{CONFIG.emails.map((e) => <a key={e} className="ulink block" href={`mailto:${e}`}>{e}</a>)}</p>
      <p><a className="ulink" href={CONFIG.instagram} target="_blank" rel="noopener">Instagram: @gandharv_co</a></p>
    </Reveal>
    <Reveal delay={100}><ContactForm /></Reveal>
  </div></Sec>
  <OfficeMap />
</>;

export function BrandPage({ brand, open }) {
  const items = brand.photos.map((src, i) => ({ src, name: `${brand.name} ${i + 1}` }));
  const keys = Object.keys(BRANDS); const next = BRANDS[keys[(keys.indexOf(brand.key) + 1) % keys.length]];
  return <>
    <PageTop eyebrow={brand.kind || "Event"} title={brand.name} bg={brand.cover}>
      <a className="back" href={href("clients")}>← All clients</a>
      {brand.sub && <p>{brand.sub}</p>}
    </PageTop>
    {brand.text && <Sec className="brandtext"><Reveal><p className="lead">{brand.text}</p></Reveal>
      {brand.rows.length > 0 && <Reveal delay={100}><table className="eng"><thead><tr><th>Engagement</th><th>Station</th></tr></thead><tbody>{brand.rows.map(([a, b], i) => <tr key={i}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></Reveal>}</Sec>}
    <Sec className="flush">
      {items.length ? <Gallery items={items} open={open} /> : <p className="soon">Photographs from this event are being added. To show them here, put the images in <code>src/brands/{brand.key}/</code>.</p>}
    </Sec>
    <section className="nextbrand"><span className="eyebrow gold">Next</span><a href={href(`brand-${next.key}`)}><h2>{next.name} →</h2></a></section>
  </>;
}

export const PAGES = { home: Home, about: About, social: Social, commercial: Commercial, new: New, work: Work, clients: Clients, team: Team, contact: Contact };
