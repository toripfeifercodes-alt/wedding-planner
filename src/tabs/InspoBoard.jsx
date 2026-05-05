import { useSection } from '../context/WeddingContext'
import ImageUploader from '../components/ImageUploader'
import KenteStrip from '../components/KenteStrip'

const SECTIONS = [
  { key: 'white_vibes',    label: 'White Wedding Vibes',        emoji: '🤍', ghana: false },
  { key: 'kente_inspo',   label: 'Traditional / Kente Inspo',  emoji: '🌍', ghana: true  },
  { key: 'dress_inspo',   label: 'Dress & Outfit Ideas',       emoji: '👗', ghana: false },
  { key: 'decor_inspo',   label: 'Decor & Flowers',            emoji: '🌸', ghana: false },
  { key: 'announce_inspo',label: 'Announcement Inspo',         emoji: '📣', ghana: false },
  { key: 'food_inspo',    label: 'Food & Cake',                emoji: '🍰', ghana: false },
  { key: 'bouquet_inspo', label: 'Bouquet & Bridesmaid Style', emoji: '💐', ghana: false },
  { key: 'music_inspo',   label: 'Music & Vibe References',    emoji: '🎵', ghana: false },
]

function InspoSection({ sKey, label, emoji, ghana }) {
  const [s, , set] = useSection(`inspo_${sKey}`)
  return (
    <div className={`card${ghana ? ' ghana' : ''}`}>
      {ghana && <><KenteStrip /><div style={{ height: 16 }} /></>}
      <ImageUploader
        label={`${emoji} ${label}`}
        images={s.images || []}
        onChange={v => set('images', v)}
        sectionKey={`inspo-${sKey}`}
      />
    </div>
  )
}

export default function InspoBoard() {
  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">✨</span>
          <div>
            <div className="tab-title">Inspo Board</div>
            <div className="tab-desc">Upload photos to build your mood board</div>
          </div>
        </div>
      </div>

      {SECTIONS.map(s => (
        <InspoSection key={s.key} sKey={s.key} label={s.label} emoji={s.emoji} ghana={s.ghana} />
      ))}
    </div>
  )
}
