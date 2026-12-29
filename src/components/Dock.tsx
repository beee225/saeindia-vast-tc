import { Home, Info, Eye, CalendarDays, Wrench, Users, Mail, type LucideIcon } from 'lucide-react'
import { nav } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'

const icons: Record<(typeof nav)[number][0], LucideIcon> = { home: Home, about: Info, vision: Eye, events: CalendarDays, projects: Wrench, team: Users, contact: Mail }

export default function Dock() {
  const active = useActiveSection()
  return (
    <nav aria-label="Quick navigation" className="dock navglass">
      {nav.map(([id, label], i) => {
        const Icon = icons[id]
        return <a key={id} href={`#${id}`} aria-label={label} aria-current={active === id ? 'true' : undefined} className="dock-item">
          <span className="float grid" style={{ animationDelay: `${-i}s` }}><Icon size={20} /></span>
          <span className="dock-tip" aria-hidden="true">{label}</span>
        </a>
      })}
    </nav>)
}
