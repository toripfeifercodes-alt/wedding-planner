const ALL_SHOTS = [
  'Getting Ready',
  'First Look',
  'Aisle Walk',
  'Ring Exchange',
  'The Kiss',
  'Guest Reactions',
  'Full Family Portrait',
  'First Dance',
  'Cake Cutting',
  'Candid Dancing',
  'Golden Hour',
  'Kente Portraits',
  'Drumming Shots',
  'Knocking Ceremony',
  'Behind the Scenes',
  'Bouquet & Florals',
]

export default function ShotList({ selected = [], onChange }) {
  const toggle = shot => {
    if (selected.includes(shot)) onChange(selected.filter(s => s !== shot))
    else onChange([...selected, shot])
  }

  return (
    <div className="shot-grid">
      {ALL_SHOTS.map(shot => {
        const on = selected.includes(shot)
        return (
          <div key={shot} className={`shot-item${on ? ' on' : ''}`} onClick={() => toggle(shot)}>
            <div className="shot-check">{on ? '✓' : ''}</div>
            <span>{shot}</span>
          </div>
        )
      })}
    </div>
  )
}
