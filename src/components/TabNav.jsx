const TABS = [
  { id: 'overview',     label: 'Overview' },
  { id: 'engagement',   label: 'Engagement' },
  { id: 'announcement', label: 'Announcement' },
  { id: 'knocking',     label: 'Knocking' },
  { id: 'traditional',  label: 'Traditional' },
  { id: 'white',        label: 'White Wed' },
  { id: 'bridal',       label: 'Bridal Party' },
  { id: 'photos',       label: 'Photos & Video' },
  { id: 'inspo',        label: 'Inspo Board' },
  { id: 'invitations',  label: 'Invitations' },
  { id: 'tiktok',       label: 'TikTok & Content' },
]

export { TABS }

export default function TabNav({ active, onSelect }) {
  return (
    <nav className="tab-nav" role="tablist">
      {TABS.map(t => (
        <button
          key={t.id}
          role="tab"
          aria-selected={active === t.id}
          className={`tab-btn${active === t.id ? ' active' : ''}`}
          onClick={() => onSelect(t.id)}
        >
          {t.label}
        </button>
      ))}
    </nav>
  )
}
