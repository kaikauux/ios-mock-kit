import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  Bell,
  CalendarDays,
  Camera,
  ChevronRight,
  Clock3,
  Layers3,
  MessageSquareText,
  Mic,
  ScanLine,
  Sparkles,
  WandSparkles,
} from 'lucide-react'
import { GlassCard, ListRow, NavBar, PhoneFrame, SegmentedControl, StatusBar, TabBar } from './components/ios'
import type { DemoMode } from './components/ios'

const modes: { id: DemoMode; label: string }[] = [
  { id: 'capture', label: 'Capture' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'briefing', label: 'Briefing' },
]

const tabItems = [
  { id: 'capture', label: 'Home', icon: <Sparkles size={16} strokeWidth={2.4} /> },
  { id: 'schedule', label: 'Plan', icon: <CalendarDays size={16} strokeWidth={2.4} /> },
  { id: 'briefing', label: 'Inbox', icon: <MessageSquareText size={16} strokeWidth={2.4} /> },
]

const featureCards = [
  {
    title: 'Real iPhone anatomy',
    body: 'Safe areas, nav bars, tab bars, inset lists, sheets, and the little proportions generic web kits usually miss.',
  },
  {
    title: 'Built for browser demos',
    body: 'Use React to wire flows together, swap states, and present native-feeling mocks without moving into SwiftUI too early.',
  },
  {
    title: 'Productizable foundation',
    body: 'The repo is structured like a tiny system, not a one-off Dribbble shot, so it can grow into a package later.',
  },
]

const componentRows = [
  'Status bar + safe-area shell',
  'Large-title nav bars',
  'Segmented controls',
  'Inset grouped list rows',
  'Utility cards and signal chips',
  'Tab bars and bottom sheets',
]

function App() {
  const [mode, setMode] = useState<DemoMode>('capture')

  const demoMeta = useMemo(() => {
    if (mode === 'capture') {
      return {
        label: 'Field note flow',
        title: 'Capture from voice, photo, or scan',
        body: 'A modern iPhone-style surface for fast field intake. The controls outside the phone swap between polished product states.',
      }
    }

    if (mode === 'schedule') {
      return {
        label: 'Planner flow',
        title: 'Switch into schedule and staffing views',
        body: 'The same component language carries into calmer planning screens with grouped cards, timeline rows, and utility chips.',
      }
    }

    return {
      label: 'Briefing flow',
      title: 'Show alerts, summaries, and bottom sheets',
      body: 'This mode leans into a denser briefing surface with sheets, unread states, and action affordances that still feel native.',
    }
  }, [mode])

  return (
    <div className="page-shell">
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />

      <main className="site-wrap">
        <section className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow-pill">iOS mock kit for modern product teams</div>
            <h1>Believable iPhone app mocks, in React, with native-ish 2026 polish.</h1>
            <p className="lede">
              Glassframe is a tiny component system for teams that need iPhone-looking UI fast: landing pages,
              clickable demos, investor screens, product concepts, and pre-native exploration.
            </p>

            <div className="hero-actions">
              <a className="primary-action" href="#demo-kit">
                Explore the kit
              </a>
              <a className="secondary-action" href="#shipping-notes">
                Shipping notes
              </a>
            </div>

            <div className="hero-proof-row">
              <div>
                <strong>12</strong>
                <span>reusable surfaces in v0</span>
              </div>
              <div>
                <strong>3</strong>
                <span>interactive demo states</span>
              </div>
              <div>
                <strong>1</strong>
                <span>Railway deploy path</span>
              </div>
            </div>
          </div>

          <div className="hero-preview" id="demo-kit">
            <div className="preview-header">
              <div>
                <span className="section-kicker">{demoMeta.label}</span>
                <h2>{demoMeta.title}</h2>
              </div>
              <p>{demoMeta.body}</p>
            </div>

            <div className="preview-controls">
              <SegmentedControl options={modes} active={mode} onChange={setMode} />
            </div>

            <PhoneFrame>
              <StatusBar />
              <PhoneScene mode={mode} />
              <TabBar items={tabItems} active={mode} />
            </PhoneFrame>
          </div>
        </section>

        <section className="feature-grid">
          {featureCards.map((card) => (
            <GlassCard key={card.title}>
              <p className="card-label">Why it lands</p>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </GlassCard>
          ))}
        </section>

        <section className="system-grid">
          <div className="system-copy">
            <span className="section-kicker">The system</span>
            <h2>A small design language, not a screenshot generator.</h2>
            <p>
              The kit leans on typography, spacing, blur, radii, and insets that read as current iPhone UI without
              pretending to be a literal Apple SDK. That keeps it useful in product work and safer to release.
            </p>
          </div>

          <GlassCard tone="accent">
            <div className="component-stack">
              {componentRows.map((row) => (
                <div key={row} className="component-row">
                  <span>{row}</span>
                  <ChevronRight size={16} />
                </div>
              ))}
            </div>
          </GlassCard>
        </section>

        <section className="shipping-grid" id="shipping-notes">
          <GlassCard>
            <p className="card-label">Repo shape</p>
            <h3>Designed to grow into a package.</h3>
            <p>
              Components live separately from the marketing page, the demo is state-driven, and the deploy target is a
              static build. That means you can keep iterating on visuals without rebuilding the whole stack.
            </p>
          </GlassCard>

          <GlassCard>
            <p className="card-label">Release path</p>
            <h3>Easy next steps if this turns into a product.</h3>
            <p>
              Split the component folder into a package, add a docs site, ship Figma parity tokens, and publish themed
              starter screens for SaaS, productivity, health, finance, and AI apps.
            </p>
          </GlassCard>
        </section>
      </main>
    </div>
  )
}

function PhoneScene({ mode }: { mode: DemoMode }) {
  if (mode === 'schedule') {
    return <ScheduleScreen />
  }

  if (mode === 'briefing') {
    return <BriefingScreen />
  }

  return <CaptureScreen />
}

function CaptureScreen() {
  return (
    <div className="phone-content">
      <NavBar eyebrow="Tuesday · Mission Bay" title="Capture" trailing={<IconButton icon={<Bell size={15} />} />} />

      <div className="screen-section stack-sm">
        <GlassCard tone="accent">
          <div className="hero-tile">
            <div>
              <p className="card-label">Ready for intake</p>
              <h4>What happened in the field?</h4>
              <p>Start with voice and let the system turn it into a clean daily note, tagged issue, or follow-up task.</p>
            </div>
            <div className="chip-row">
              <span className="signal-chip accent">
                <Mic size={14} />
                Live note
              </span>
              <span className="signal-chip">
                <ScanLine size={14} />
                Photo scan
              </span>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mini-grid">
            <MiniAction icon={<Mic size={18} />} title="Voice" subtitle="22 sec to structured note" />
            <MiniAction icon={<Camera size={18} />} title="Photo" subtitle="Markup-ready evidence" />
            <MiniAction icon={<WandSparkles size={18} />} title="AI clean-up" subtitle="Summaries + tags" />
          </div>
        </GlassCard>
      </div>

      <div className="screen-section">
        <p className="section-label">Recent captures</p>
        <div className="list-group">
          <ListRow
            leading={<ColorBadge tone="orange" />}
            title="Waterproofing edge needs inspection"
            subtitle="Tagged to Level 12 · 4 min ago"
            trailing={<span className="metric">High</span>}
          />
          <ListRow
            leading={<ColorBadge tone="blue" />}
            title="Curtain wall delivery rescheduled"
            subtitle="Schedule note · synced to coordinator"
            trailing={<span className="metric muted">Today</span>}
          />
          <ListRow
            leading={<ColorBadge tone="green" />}
            title="Walkthrough complete"
            subtitle="7 photos bundled into recap"
            trailing={<ChevronRight size={16} />}
          />
        </div>
      </div>
    </div>
  )
}

function ScheduleScreen() {
  return (
    <div className="phone-content">
      <NavBar eyebrow="Week 19" title="Plan" trailing={<IconButton icon={<Layers3 size={15} />} />} />

      <div className="screen-section stack-sm">
        <GlassCard>
          <div className="timeline-card">
            <div>
              <p className="card-label">Tomorrow's push</p>
              <h4>Facade install is now driving the sequence.</h4>
            </div>
            <span className="signal-chip accent">
              <Clock3 size={14} />
              6 blockers cleared
            </span>
          </div>
        </GlassCard>

        <div className="list-group">
          <ListRow title="6:30 AM crew prep" subtitle="Lift staging · 10 people" trailing={<span className="metric">On track</span>} />
          <ListRow title="9:00 AM facade arrival" subtitle="North loading zone" trailing={<span className="metric muted">Truck 2</span>} />
          <ListRow title="2:00 PM punch sweep" subtitle="West core + lobby" trailing={<span className="metric muted">48 items</span>} />
        </div>
      </div>

      <div className="screen-section">
        <p className="section-label">Crew notes</p>
        <GlassCard tone="accent">
          <div className="crew-note">
            <span className="signal-chip dark">
              <Sparkles size={14} />
              Suggested adjustment
            </span>
            <p>
              Shift electrical walkthrough to late afternoon. Morning congestion is likely if the facade team unloads on the
              current sequence.
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

function BriefingScreen() {
  return (
    <div className="phone-content">
      <NavBar eyebrow="Unread briefing" title="Inbox" trailing={<IconButton icon={<Sparkles size={15} />} />} />

      <div className="screen-section stack-sm">
        <GlassCard>
          <div className="briefing-topline">
            <div>
              <p className="card-label">Morning brief</p>
              <h4>Three things changed overnight.</h4>
            </div>
            <span className="signal-chip accent">06:20 digest</span>
          </div>
        </GlassCard>

        <div className="list-group">
          <ListRow title="Safety review posted" subtitle="2 unread actions" trailing={<span className="dot-indicator" />} />
          <ListRow title="Concrete supplier confirmed delay" subtitle="Estimated slip: 45 minutes" trailing={<span className="metric">Alert</span>} />
          <ListRow title="Owner walkthrough moved to Friday" subtitle="Calendar updated" trailing={<ChevronRight size={16} />} />
        </div>
      </div>

      <div className="sheet-overlay">
        <div className="sheet-handle" />
        <div className="sheet-copy">
          <p className="card-label">Quick action sheet</p>
          <h4>Generate a clean summary?</h4>
          <p>Turn the unread items into a two-minute verbal brief, a Slack-ready summary, or a project log entry.</p>
        </div>
        <div className="sheet-actions">
          <button type="button" className="sheet-primary">
            Generate summary
          </button>
          <button type="button" className="sheet-secondary">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  )
}

function MiniAction({ icon, title, subtitle }: { icon: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="mini-action">
      <span className="mini-icon">{icon}</span>
      <strong>{title}</strong>
      <span>{subtitle}</span>
    </div>
  )
}

function ColorBadge({ tone }: { tone: 'orange' | 'blue' | 'green' }) {
  return <span className={`color-badge ${tone}`} />
}

function IconButton({ icon }: { icon: ReactNode }) {
  return <button className="icon-button">{icon}</button>
}

export default App
