import { useWedding } from '../context/WeddingContext'
import KenteStrip from '../components/KenteStrip'

const CEREMONIES = [
  { name: 'Engagement', key: 'engagement', dateField: 'proposal_date', emoji: '💍' },
  { name: 'Engagement Shoot', key: 'announcement', dateField: 'shoot_date', emoji: '📸' },
  { name: 'Knocking Ceremony (Kokooko)', key: 'knocking', dateField: 'date', emoji: '🥁' },
  { name: 'Traditional Wedding', key: 'traditional', dateField: 'date', emoji: '👑' },
  { name: 'White Wedding', key: 'white', dateField: 'date', emoji: '💒' },
]

const CHECKLIST = [
  { label: 'White wedding date set', key: 'white', field: 'date' },
  { label: 'Traditional wedding date set', key: 'traditional', field: 'date' },
  { label: 'Knocking ceremony date set', key: 'knocking', field: 'date' },
  { label: 'White wedding venue confirmed', key: 'white', field: 'venue' },
  { label: 'Traditional wedding venue confirmed', key: 'traditional', field: 'venue' },
  { label: 'Knocking ceremony venue confirmed', key: 'knocking', field: 'venue' },
  { label: 'Officiant booked', key: 'white', field: 'officiant' },
  { label: 'White wedding MC confirmed', key: 'white', field: 'mc' },
  { label: 'Traditional wedding MC confirmed', key: 'traditional', field: 'mc' },
  { label: 'Photographer booked (white wedding)', key: 'white', field: 'photographer' },
  { label: 'Photographer booked (traditional)', key: 'traditional', field: 'photographer' },
  { label: 'Videographer booked', key: 'white', field: 'videographer' },
  { label: 'Dress style chosen', key: 'white', field: 'dress_style' },
  { label: "Bride's kente outfit planned", key: 'traditional', field: 'bride_kente' },
  { label: "Groom's suit chosen", key: 'white', field: 'groom_suit' },
  { label: 'First dance song chosen', key: 'white', field: 'first_dance' },
  { label: 'Engagement shoot date set', key: 'announcement', field: 'shoot_date' },
  { label: 'MOH confirmed', key: 'bridal', field: 'moh_name' },
  { label: 'Invitation style selected', key: 'invitations', field: 'style_tags' },
  { label: 'Traditional food menu planned', key: 'traditional', field: 'food_menu' },
]

function fmt(dateStr) {
  if (!dateStr) return null
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })
}

export default function Overview() {
  const { data } = useWedding()

  const done = CHECKLIST.filter(c => {
    const val = data?.[c.key]?.[c.field]
    if (Array.isArray(val)) return val.length > 0
    return !!val
  }).length

  const pct = Math.round((done / CHECKLIST.length) * 100)

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">📋</span>
          <div>
            <div className="tab-title">Overview</div>
            <div className="tab-desc">Your wedding at a glance</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Planning Progress</div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <div style={{ fontSize: 13, color: '#999', marginBottom: 16 }}>{done} of {CHECKLIST.length} milestones complete — {pct}%</div>
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-num">{done}</div>
            <div className="stat-lbl">Done</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{CHECKLIST.length - done}</div>
            <div className="stat-lbl">To Do</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{pct}%</div>
            <div className="stat-lbl">Complete</div>
          </div>
        </div>
        <KenteStrip />
      </div>

      <div className="card">
        <div className="card-title">Ceremony Timeline</div>
        <div className="timeline">
          {CEREMONIES.map((c, i) => {
            const dateStr = data?.[c.key]?.[c.dateField]
            const formatted = fmt(dateStr)
            return (
              <div key={c.key} className={`tl-event${!dateStr ? ' future' : ''}`}>
                <div className="tl-name">{c.emoji} {c.name}</div>
                {formatted
                  ? <div className="tl-date">{formatted}</div>
                  : <div className="tl-no-date">Date not set yet</div>
                }
              </div>
            )
          })}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Milestone Checklist</div>
        {CHECKLIST.map((c, i) => {
          const val = data?.[c.key]?.[c.field]
          const isDone = Array.isArray(val) ? val.length > 0 : !!val
          return (
            <div key={i} className="check-item">
              <div className={`check-circle${isDone ? ' done' : ''}`}>{isDone ? '✓' : ''}</div>
              <span style={{ textDecoration: isDone ? 'line-through' : 'none', color: isDone ? '#aaa' : 'inherit' }}>
                {c.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
