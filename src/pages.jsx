import { useState } from "react";
import { PROJECTS, STEPS } from "./data.js";
import { BrandWall, ContactForm, Cta, Gallery, Hero, List, Photo, Section, WhatsApp } from "./components.jsx";

const Closing = ({ title, cta }) => <Section className="gold"><h2>{title}</h2><Cta>{cta}</Cta></Section>;

const Home = ({ open }) => <>
  <Hero title="Every celebration has its own music." text="Gandharv handles events, production and branding, from the first idea to the last light." images={[1, 2, 4]} cta="See our work" to="work" />
  <div className="tick"><span>Events</span><span>Production</span><span>Branding</span></div>
  <div className="ribbon"><div>{[...PROJECTS, ...PROJECTS].map((p, i) => <Photo key={i} src={p.src} name={p.name} open={open} />)}</div></div>
  <BrandWall />
  <Section><h2>From idea to show day</h2><List items={STEPS} /></Section>
  <Closing title="Let’s create something memorable." cta="Let’s talk" />
</>;

const About = ({ open }) => <>
  <Hero title="We set the stage." text="We care about how a room feels when the doors open." images={[2, 1, 3]} cta="Let’s talk" />
  <Section><h2>Who we are</h2><p>Gandharv works across events, production and branding, for celebrations and businesses.</p><p><em>[Client to add: founder, team and company story.]</em></p></Section>
  <Section className="gold"><h2>How we work</h2><List items={STEPS} /></Section>
  <Section><Gallery open={open} /></Section>
</>;

const Social = ({ open }) => <>
  <Hero title="For the days you’ll retell for years." text="Celebrations designed around your people and your rituals." images={[4, 2, 3]} cta="Plan your celebration" />
  <Section><h2>Celebrations we design</h2><List items={[["Weddings and engagements","Ceremonies, sangeet and receptions."],["Anniversaries and birthdays","Milestones marked with personality."],["Private gatherings","Smaller rooms, closer detail."]]} /></Section>
  <Section><Gallery filter="Social" open={open} /></Section>
  <Closing title="Planning a celebration?" cta="Plan your celebration" />
</>;

const Commercial = ({ open }) => <>
  <Hero title="Make the room take notice." text="Conferences, launches and brand experiences, produced to run on time." images={[6, 5, 1]} cta="Discuss your next event" />
  <Section><h2>What we produce</h2><List items={[["Conferences","Stage, screens, sound and delegate flow."],["Launches and activations","Reveals and interactive brand spaces."],["Exhibitions","Stalls, signage and visitor movement."],["Corporate celebrations","Awards nights and company milestones."]]} /></Section>
  <BrandWall />
  <Section><Gallery filter="Commercial" open={open} /></Section>
  <Closing title="Have a date in mind?" cta="Discuss your next event" />
</>;

function Work({ open }) {
  const [filter, setFilter] = useState("All");
  return <>
    <Section>
      <h1>Our work</h1>
      <p style={{ margin: "28px 0", display: "flex", gap: 28 }}>
        {["All", "Social", "Commercial"].map((f) => <button key={f} className="link" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
      </p>
      <Gallery filter={filter === "All" ? "" : filter} open={open} />
    </Section>
    <BrandWall />
  </>;
}

const Contact = () => (
  <Section>
    <div className="split">
      <div><h1>Let’s talk.</h1><p>Share the occasion, date and place.</p><p style={{ margin: "20px 0" }}><WhatsApp className="link cta">Chat on WhatsApp</WhatsApp></p><p><em>[Phone and email to be added.]</em></p></div>
      <ContactForm />
    </div>
  </Section>
);

export function BrandPage({ brand, open }) {
  return (
    <Section>
      <h1>{brand.name}</h1><p>Event photographs</p><br />
      {brand.photos.length
        ? <div className="grid">{brand.photos.map((src, i) => <Photo key={src} src={src} name={`${brand.name} ${i + 1}`} open={open} />)}</div>
        : <p><em>Photos from this event are coming soon.</em></p>}
      <br /><Cta to="home">Back to all brands</Cta>
    </Section>
  );
}

export const PAGES = { home: Home, about: About, social: Social, commercial: Commercial, work: Work, contact: Contact };
