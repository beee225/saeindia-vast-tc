import { Instagram, Linkedin } from 'lucide-react'
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import AboutVisual from './AboutVisual'
import { events, projects, team, faculty, socials, credit, nav, type EventItem, type Project, type Member } from '../data/content'
import logo from '../assets/logo.webp'

function Section({ id, title, sub, dark, children }: { id: string; title: string; sub?: string; dark?: boolean; children: ReactNode }) {
  return <section id={id} className={`px-6 py-24 ${dark ? 'dark' : ''}`}>
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} className="mx-auto max-w-6xl">
      <h2 className="font-display text-4xl font-extrabold md:text-6xl">{title}</h2>
      {sub && <p className="mt-3 text-lg opacity-80">{sub}</p>}
      <div className="mt-12">{children}</div>
    </motion.div>
  </section>
}

function EventCard({ e }: { e: EventItem }) {
  return <article className="glass overflow-hidden rounded-3xl">
    {e.photos && <div className="grid gap-3 p-3 md:grid-cols-2">
      {e.photos.map((p, i) => <motion.figure key={p.src} initial={{ opacity: 0, y: 60, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, delay: i === 2 ? 0.15 : 0, ease: [0.2, 0, 0, 1] }} className={`overflow-hidden rounded-2xl ${i === 0 ? 'md:col-span-2' : ''}`}>
        <img src={p.src} alt={p.alt} width={p.tall ? 780 : 1280} height={p.tall ? 1040 : 960} loading="lazy" className={`${p.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'} h-auto w-full object-cover transition-transform duration-500 hover:scale-105`} />
      </motion.figure>)}
    </div>}
    <div className="p-6 md:p-8">
      <p className="text-sm font-semibold text-[#6C44D9]">{[e.status, e.date].filter(Boolean).join(', ')}</p>
      <h3 className="font-display my-3 text-3xl">{e.title}</h3><p>{e.summary}</p>
      {e.venue && <details className="mt-5"><summary className="cursor-pointer font-semibold text-[#4B2E83]">View event details</summary>
        <p className="mt-3">Time: {e.time}<br />Venue: {e.venue}</p>{e.guest && <p className="mt-2">Chief guest: {e.guest}</p>}</details>}
    </div>
  </article>
}

function ProjectCard({ p }: { p: Project }) {
  return <article className="glass overflow-hidden rounded-3xl">
    <div className="grid items-stretch gap-3 p-3 md:grid-cols-[16fr_9fr]">
      {p.photos.map((ph, i) => <motion.figure key={ph.src} initial={{ opacity: 0, y: 60, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, delay: i * 0.15, ease: [0.2, 0, 0, 1] }} className="overflow-hidden rounded-2xl">
        <img src={ph.src} alt={ph.alt} width={ph.width} height={ph.height} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
      </motion.figure>)}
    </div>
    <div className="p-6 md:p-8"><p className="text-sm font-semibold text-[#6C44D9]">{p.category}</p><h3 className="font-display my-2 text-3xl">{p.name}</h3><p>{p.description}</p></div>
  </article>
}

function TeamCard({ m }: { m: Member }) {
  return <article className="glass lift overflow-hidden rounded-3xl text-center">
    <img src={m.photo} alt={m.name} loading="lazy" width={480} height={600} className="aspect-[4/5] w-full object-cover" />
    <div className="p-4"><h3 className="font-display">{m.name}</h3><p className="text-sm text-[#4B2E83]">{m.role}</p></div>
  </article>
}

const icons: Record<string, typeof Instagram> = { Instagram, LinkedIn: Linkedin }

function Social({ label, url }: { label: string; url: string }) {
  const Icon = icons[label]
  const style = 'grid h-14 w-14 place-items-center rounded-full border border-[#BCA6FF] bg-white/10'
  return url
    ? <a className={`${style} transition-transform hover:-translate-y-1 hover:bg-[#6C44D9]`} href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon size={26} /></a>
    : <span className={`${style} opacity-40`} role="img" aria-label={`${label}, link coming soon`} title="Link coming soon"><Icon size={26} /></span>
}

export default function Sections() {
  return <main>
    <Section id="about" title="About our chapter">
      <div className="grid gap-8 md:grid-cols-2">
        <p className="text-2xl leading-relaxed">We bring students together around innovation, collaboration and excellence in the automotive and mobility field. SAEINDIA is the Society of Automotive Engineers in India.</p>
        <AboutVisual />
      </div>
    </Section>
    <Section id="vision" title="Vision" dark>
      <p className="max-w-4xl text-2xl md:text-4xl md:leading-snug">Our vision is to inspire the next generation of automotive and mobility engineers through innovation, technical excellence, collaboration and hands-on engineering experiences.</p>
      <p className="mt-3 text-sm opacity-70">Proposed draft, subject to chapter approval.</p>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">{['Innovation', 'Engineering excellence', 'Collaboration'].map((p, i) => <li key={p} className="float rounded-3xl border border-[#BCA6FF]/40 bg-white/10 p-8 font-display text-xl" style={{ animationDelay: `${-i * 2}s` }}>{p}</li>)}</ul>
    </Section>
    <Section id="events" title="Our events" sub="Experiences, innovation and engineering together.">
      <div className="grid gap-6">{events.map(e => <EventCard key={e.title} e={e} />)}</div>
      <p className="mt-6">Upcoming events will be listed here once announced.</p>
    </Section>
    <Section id="projects" title="Our projects" sub="Ideas transformed into engineering possibilities.">
      <div className="grid gap-6">{projects.map(p => <ProjectCard key={p.name} p={p} />)}</div>
    </Section>
    <Section id="team" title="Meet our team" sub="The people behind innovation and engineering.">
      <h3 className="font-display mb-4 text-2xl">Faculty coordinators</h3>
      <div className="mx-auto mb-12 grid max-w-2xl grid-cols-2 gap-4">{faculty.map(m => <TeamCard key={m.name} m={m} />)}</div>
      <h3 className="font-display mb-4 text-2xl">Office bearers</h3>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">{team.map(m => <TeamCard key={m.role} m={m} />)}</div>
    </Section>
    <Section id="contact" title="Get in touch" sub="Connect with our chapter on Instagram and LinkedIn." dark>
      <div className="flex flex-wrap gap-4">{socials.map(s => <Social key={s.label} {...s} />)}</div>
      <address className="mt-8 not-italic">Vidya Academy of Science and Technology, Technical Campus, Kilimanoor.</address>
    </Section>
    <footer className="bg-[#100B24] px-6 pb-10 text-center text-[#DDD0FF]">
      <div className="flow mb-10 h-px" />
      <img src={logo} alt="" loading="lazy" className="mx-auto h-20 rounded-2xl bg-white p-2" />
      <p className="font-display mt-4">SAEINDIA VAST TC KILIMANOOR</p><p>Society of Automotive Engineers India</p><p>Vidya Academy of Science and Technology, Technical Campus, Kilimanoor.</p>
      <nav aria-label="Footer" className="my-6 flex flex-wrap justify-center gap-4">{nav.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
      <p className="text-sm">© {new Date().getFullYear()} SAEINDIA VAST TC Kilimanoor</p>
    </footer>
    <section aria-label="Website credit" className="bg-black px-6 pt-12 pb-32 text-center text-white">
      <a href={credit.instagram} target="_blank" rel="noreferrer" aria-label={`${credit.name} on Instagram`} className="bee-ring mx-auto transition-transform hover:scale-105">
        <img src={credit.logo} alt="" width={144} height={144} loading="lazy" />
      </a>
      <p className="font-display mt-4">Website built by {credit.name}</p>
    </section>
  </main>
}
