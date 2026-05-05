import { useWedding } from '../context/WeddingContext'

function getDaysTo(dateStr) {
  if (!dateStr) return null
  const target = new Date(dateStr)
  const now = new Date()
  const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24))
  return diff
}

export default function Header() {
  const { data, syncStatus } = useWedding()
  const weddingDate = data?.white?.date
  const days = getDaysTo(weddingDate)

  return (
    <header className="header">
      <div className="header-brand">
        <span className="header-brand-sub">Our Wedding</span>
        <div className="header-brand-name">💍 The Big Day</div>
      </div>

      {days !== null && (
        <div className="countdown">
          <div className="countdown-num">{days > 0 ? days : days === 0 ? '🎉' : Math.abs(days)}</div>
          <span className="countdown-lbl">
            {days > 0 ? 'days to go' : days === 0 ? 'today!' : 'days ago'}
          </span>
        </div>
      )}

      <div className="sync">
        <div className={`sync-dot ${syncStatus}`} />
        <span className="sync-txt">{syncStatus === 'synced' ? 'Synced' : syncStatus === 'syncing' ? 'Saving' : syncStatus === 'loading' ? 'Loading' : 'Offline'}</span>
      </div>
    </header>
  )
}
