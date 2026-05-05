import { useSection } from '../context/WeddingContext'
import Field from '../components/Field'
import ImageUploader from '../components/ImageUploader'
import ShotList from '../components/ShotList'
import KenteStrip from '../components/KenteStrip'

function CeremonyPhotoCard({ title, sectionKey, ghana }) {
  const [s, , set] = useSection(sectionKey)
  return (
    <div className={`card${ghana ? ' ghana' : ''}`}>
      {ghana && <><KenteStrip /><div style={{ height: 16 }} /></>}
      <div className="card-title">{title}</div>
      <div className="grid-2">
        <Field label="Photographer Name" value={s.photographer_name} onChange={v => set('photographer_name', v)} />
        <Field label="Photographer Contact" value={s.photographer_contact} onChange={v => set('photographer_contact', v)} />
      </div>
      <div className="grid-2">
        <Field label="Photographer Status" type="select" options={['Searching', 'In talks', 'Booked & confirmed', 'Paid in full']} value={s.photographer_status} onChange={v => set('photographer_status', v)} />
        <Field label="Photographer Rate" value={s.photographer_rate} onChange={v => set('photographer_rate', v)} placeholder="Package / price" />
      </div>
      <div className="sep" />
      <div className="grid-2">
        <Field label="Videographer Name" value={s.videographer_name} onChange={v => set('videographer_name', v)} />
        <Field label="Videographer Contact" value={s.videographer_contact} onChange={v => set('videographer_contact', v)} />
      </div>
      <div className="grid-2">
        <Field label="Videographer Status" type="select" options={['Searching', 'In talks', 'Booked & confirmed', 'Paid in full']} value={s.videographer_status} onChange={v => set('videographer_status', v)} />
        <Field label="Videographer Rate" value={s.videographer_rate} onChange={v => set('videographer_rate', v)} placeholder="Package / price" />
      </div>
      <Field label="Notes / Special Requests" type="textarea" value={s.notes} onChange={v => set('notes', v)} rows={2} />
    </div>
  )
}

export default function PhotosVideo() {
  const [s, , set] = useSection('photos')

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">📷</span>
          <div>
            <div className="tab-title">Photos & Video</div>
            <div className="tab-desc">Photographers, videographers, must-have shots</div>
          </div>
        </div>
      </div>

      <CeremonyPhotoCard title="📸 Engagement Shoot" sectionKey="photos_engagement" />
      <CeremonyPhotoCard title="🥁 Knocking Ceremony" sectionKey="photos_knocking" ghana />
      <CeremonyPhotoCard title="👑 Traditional Wedding" sectionKey="photos_traditional" ghana />
      <CeremonyPhotoCard title="💒 White Wedding" sectionKey="photos_white" />

      <div className="card">
        <div className="card-title">Must-Have Shot Wishlist</div>
        <p style={{ fontSize: 13, color: '#999', marginBottom: 14 }}>Tap to toggle shots you want captured.</p>
        <ShotList
          selected={s.must_have_shots || []}
          onChange={v => set('must_have_shots', v)}
        />
      </div>

      <div className="card">
        <div className="card-title">Notes for Photographers</div>
        <Field label="General Notes" type="textarea" value={s.general_notes} onChange={v => set('general_notes', v)} placeholder="Style preferences, poses to avoid, family dynamics to be aware of, cultural considerations…" rows={5} />
        <Field label="Golden Hour Location Ideas" value={s.golden_hour} onChange={v => set('golden_hour', v)} placeholder="Best spots for golden hour shots…" />
        <Field label="Family Groupings" type="textarea" value={s.family_groups} onChange={v => set('family_groups', v)} placeholder="List must-have family group shots and who should be in each…" rows={4} />
      </div>

      <div className="card">
        <ImageUploader
          label="📷 Photo & Video Inspo"
          images={s.inspo_images || []}
          onChange={v => set('inspo_images', v)}
          sectionKey="photos-inspo"
        />
      </div>
    </div>
  )
}
