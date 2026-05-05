import { useSection } from '../context/WeddingContext'
import Field from '../components/Field'
import ImageUploader from '../components/ImageUploader'

export default function Announcement() {
  const [s, , set] = useSection('announcement')

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">📸</span>
          <div>
            <div className="tab-title">Announcement</div>
            <div className="tab-desc">Engagement shoot + social media reveal</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Engagement Shoot</div>
        <div className="grid-2">
          <Field label="Shoot Date" type="date" value={s.shoot_date} onChange={v => set('shoot_date', v)} />
          <Field label="Shoot Time" type="time" value={s.shoot_time} onChange={v => set('shoot_time', v)} />
        </div>
        <Field label="Location / Venue" value={s.shoot_location} onChange={v => set('shoot_location', v)} placeholder="e.g. Botanical gardens, downtown rooftop…" />
        <Field label="Photographer" value={s.photographer} onChange={v => set('photographer', v)} placeholder="Name + contact" />
        <Field label="Photographer Booked?" type="select" options={['Yes — confirmed', 'In talks', 'Still searching', 'No']} value={s.photog_status} onChange={v => set('photog_status', v)} />
        <Field label="Shoot Vibe / Aesthetic" type="textarea" value={s.shoot_vibe} onChange={v => set('shoot_vibe', v)} placeholder="Romantic, candid, editorial, Ghanaian traditional elements…" rows={3} />
        <div className="grid-2">
          <Field label="Bride's Outfit" value={s.bride_outfit} onChange={v => set('bride_outfit', v)} placeholder="What she's wearing…" />
          <Field label="Groom's Outfit" value={s.groom_outfit} onChange={v => set('groom_outfit', v)} placeholder="What he's wearing…" />
        </div>
        <Field label="Will you do a Kente look?" type="select" options={['Yes — full kente', 'Yes — kente accents', 'No', 'Undecided']} value={s.kente_look} onChange={v => set('kente_look', v)} />
        <Field label="Props & Accessories" value={s.props} onChange={v => set('props', v)} placeholder="Sign, flowers, champagne, cultural items…" />
        <Field label="Shot List Notes" type="textarea" value={s.shot_notes} onChange={v => set('shot_notes', v)} placeholder="Must-have moments for the shoot…" rows={3} />
        <Field label="Other Notes" type="textarea" value={s.notes} onChange={v => set('notes', v)} />
      </div>

      <div className="card">
        <div className="card-title">Social Media Reveal Plan</div>
        <div className="grid-2">
          <Field label="Announcement Date" type="date" value={s.announce_date} onChange={v => set('announce_date', v)} />
          <Field label="Platforms" value={s.platforms} onChange={v => set('platforms', v)} placeholder="Instagram, TikTok, Facebook…" />
        </div>
        <Field label="Caption Draft" type="textarea" value={s.caption} onChange={v => set('caption', v)} placeholder="Draft your announcement caption here…" rows={4} />
        <Field label="Hashtag" value={s.hashtag} onChange={v => set('hashtag', v)} placeholder="#OurWeddingHashtag" />
        <Field label="Who Announces First?" value={s.who_first} onChange={v => set('who_first', v)} placeholder="Both together, bride first, simultaneous post…" />
        <Field label="Family & Friends to Notify Before Posting" type="textarea" value={s.notify_first} onChange={v => set('notify_first', v)} placeholder="Parents, siblings, close friends who should know first…" rows={3} />
      </div>

      <div className="card">
        <ImageUploader
          label="📸 Announcement Inspo Photos"
          images={s.inspo_images || []}
          onChange={v => set('inspo_images', v)}
          sectionKey="announcement-inspo"
        />
      </div>
    </div>
  )
}
