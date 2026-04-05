import type { ReactNode } from 'react'

export type DemoMode = 'capture' | 'schedule' | 'briefing'

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="phone-frame">
      <div className="phone-chassis">
        <div className="phone-speaker" />
        <div className="phone-screen">{children}</div>
      </div>
    </div>
  )
}

export function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <div className="status-icons" aria-hidden="true">
        <span className="signal-dot" />
        <span className="signal-dot" />
        <span className="signal-dot" />
        <span className="battery-pill">
          <span className="battery-fill" />
        </span>
      </div>
    </div>
  )
}

export function NavBar({ eyebrow, title, trailing }: { eyebrow: string; title: string; trailing?: ReactNode }) {
  return (
    <header className="nav-bar">
      <div>
        <p className="nav-eyebrow">{eyebrow}</p>
        <h3>{title}</h3>
      </div>
      {trailing ? <div className="nav-trailing">{trailing}</div> : null}
    </header>
  )
}

export function SegmentedControl({
  options,
  active,
  onChange,
}: {
  options: { id: DemoMode; label: string }[]
  active: DemoMode
  onChange: (mode: DemoMode) => void
}) {
  return (
    <div className="segmented-control" role="tablist" aria-label="Demo mode">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={option.id === active ? 'segment active' : 'segment'}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export function GlassCard({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'accent' }) {
  return <section className={tone === 'accent' ? 'glass-card accent' : 'glass-card'}>{children}</section>
}

export function ListRow({
  leading,
  title,
  subtitle,
  trailing,
}: {
  leading?: ReactNode
  title: string
  subtitle?: string
  trailing?: ReactNode
}) {
  return (
    <div className="list-row">
      {leading ? <div className="row-leading">{leading}</div> : null}
      <div className="row-copy">
        <strong>{title}</strong>
        {subtitle ? <span>{subtitle}</span> : null}
      </div>
      {trailing ? <div className="row-trailing">{trailing}</div> : null}
    </div>
  )
}

export function TabBar({ items, active }: { items: { id: string; icon: ReactNode; label: string }[]; active: string }) {
  return (
    <nav className="tab-bar" aria-label="Primary">
      {items.map((item) => (
        <button key={item.id} type="button" className={item.id === active ? 'tab-item active' : 'tab-item'}>
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}
