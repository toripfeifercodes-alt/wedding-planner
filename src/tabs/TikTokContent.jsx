import { useSection } from '../context/WeddingContext'
import Field from '../components/Field'
import ImageUploader from '../components/ImageUploader'
import InspoLinks from '../components/InspoLinks'
import KenteStrip from '../components/KenteStrip'

const MOMENTS = [
  { key: 'proposal',      label: 'Proposal Reveal',       emoji: '💍' },
  { key: 'announcement',  label: 'Engagement Announcement', emoji: '📣' },
  { key: 'knocking',      label: 'Knocking Ceremony',      emoji: '🥁' },
  { key: 'trad_day',      label: 'Traditional Wedding Day',emoji: '👑' },
  { key: 'white_day',     label: 'White Wedding Day',      emoji: '💒' },
  { key: 'honeymoon',     label: 'Honeymoon',              emoji: '🌴' },
]

function MomentCard({ moment, sectionKey, ghana }) {
  const [s, , set] = useSection(sectionKey)
  return (
    <div className={`card${ghana ? ' ghana' : ''}`} style={{ marginBottom: 12 }}>
      {ghana && <><KenteStrip /><div style={{ height: 16 }} /></>}
      <div className="subsection-title">{moment.emoji} {moment.label}</div>
      <Field label="Content Ideas" type="textarea" value={s.ideas} onChange={v => set('ideas', v)} placeholder="Video concepts, POVs, behind the scenes moments to capture…" rows={3} />
      <Field label="Trending Sound / Song" value={s.sound} onChange={v => set('sound', v)} placeholder="Song or sound to pair with this content…" />
    </div>
  )
}

export default function TikTokContent() {
  const [s, , set] = useSection('tiktok')

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">🎬</span>
          <div>
            <div className="tab-title">TikTok & Content</div>
            <div className="tab-desc">Reels, TikToks, trending sounds, creator bookings</div>
          </div>
        </div>
      </div>

      <div className="card">
        <ImageUploader
          label="🎬 Screenshots & Inspo We Love"
          images={s.loved_images || []}
          onChange={v => set('loved_images', v)}
          sectionKey="tiktok-inspo"
        />
      </div>

      <div className="card">
        <div className="card-title">Content Ideas by Ceremony Moment</div>
        {MOMENTS.map(m => (
          <MomentCard
            key={m.key}
            moment={m}
            sectionKey={`tiktok_${m.key}`}
            ghana={m.key === 'knocking' || m.key === 'trad_day'}
          />
        ))}
      </div>

      <div className="card">
        <InspoLinks
          label="Trending Sounds Links"
          links={s.sound_links || []}
          onChange={v => set('sound_links', v)}
        />
      </div>

      <div className="card">
        <div className="card-title">Content Creator Booking</div>
        <Field label="Creator / Videographer Name" value={s.creator_name} onChange={v => set('creator_name', v)} placeholder="Person handling content creation" />
        <Field label="Contact / Handle" value={s.creator_contact} onChange={v => set('creator_contact', v)} placeholder="@handle or phone/email" />
        <Field label="Package / What's Included" type="textarea" value={s.creator_package} onChange={v => set('creator_package', v)} placeholder="Which ceremonies, deliverables, turnaround time…" rows={3} />
        <Field label="Status" type="select" options={['Searching', 'In talks', 'Booked', 'Paid']} value={s.creator_status} onChange={v => set('creator_status', v)} />
        <Field label="Rate" value={s.creator_rate} onChange={v => set('creator_rate', v)} placeholder="Cost / package rate" />
        <Field label="Notes" type="textarea" value={s.creator_notes} onChange={v => set('creator_notes', v)} placeholder="Style direction, must-capture moments, posting rights…" rows={3} />
      </div>

      <div className="card">
        <div className="card-title">General Content Strategy</div>
        <Field label="Our Hashtag(s)" value={s.hashtags} onChange={v => set('hashtags', v)} placeholder="#OurHashtag — for guests to use too" />
        <Field label="Posting Style" type="select" options={['Document everything', 'Curated highlights only', 'Mix of both', 'Private — family only', 'Undecided']} value={s.posting_style} onChange={v => set('posting_style', v)} />
        <Field label="Content Notes / Strategy" type="textarea" value={s.strategy_notes} onChange={v => set('strategy_notes', v)} placeholder="Overall direction, what to share, what stays private…" rows={4} />
      </div>
    </div>
  )
}
