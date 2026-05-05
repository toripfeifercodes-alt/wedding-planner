import { useSection } from '../context/WeddingContext'
import Field from '../components/Field'
import KenteStrip from '../components/KenteStrip'

export default function KnockingCeremony() {
  const [s, , set] = useSection('knocking')

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">🥁</span>
          <div>
            <div className="tab-title">Knocking Ceremony</div>
            <div className="tab-desc">Kokooko — the groom's family formally asks for the bride's hand</div>
          </div>
        </div>
      </div>

      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">Event Details <span className="badge badge-ghana">Ghanaian Tradition</span></div>
        <div className="grid-2">
          <Field label="Date" type="date" value={s.date} onChange={v => set('date', v)} />
          <Field label="Time" type="time" value={s.time} onChange={v => set('time', v)} />
        </div>
        <Field label="Venue" value={s.venue} onChange={v => set('venue', v)} placeholder="Location of the ceremony" />
        <Field label="Venue Address" value={s.venue_address} onChange={v => set('venue_address', v)} placeholder="Full address" />
        <Field label="Expected Guest Count" value={s.guest_count} onChange={v => set('guest_count', v)} placeholder="Approx. number of guests" />
        <Field label="MC / Host" value={s.mc} onChange={v => set('mc', v)} placeholder="Name + contact" />
        <Field label="Photographer" value={s.photographer} onChange={v => set('photographer', v)} placeholder="Name + contact" />
        <Field label="Videographer" value={s.videographer} onChange={v => set('videographer', v)} placeholder="Name + contact" />
      </div>

      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">Okyeame (Spokespeople)</div>
        <div className="subsection">
          <div className="subsection-title">Groom's Family Spokesperson</div>
          <div className="grid-2">
            <Field label="Name" value={s.okyeame_groom_name} onChange={v => set('okyeame_groom_name', v)} />
            <Field label="Contact" value={s.okyeame_groom_contact} onChange={v => set('okyeame_groom_contact', v)} />
          </div>
          <Field label="Notes" value={s.okyeame_groom_notes} onChange={v => set('okyeame_groom_notes', v)} placeholder="Role, experience, anything to coordinate…" />
        </div>
        <div className="sep" />
        <div className="subsection">
          <div className="subsection-title">Bride's Family Spokesperson</div>
          <div className="grid-2">
            <Field label="Name" value={s.okyeame_bride_name} onChange={v => set('okyeame_bride_name', v)} />
            <Field label="Contact" value={s.okyeame_bride_contact} onChange={v => set('okyeame_bride_contact', v)} />
          </div>
          <Field label="Notes" value={s.okyeame_bride_notes} onChange={v => set('okyeame_bride_notes', v)} placeholder="Role, expectations, coordination notes…" />
        </div>
      </div>

      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">Gifts to Present</div>
        <Field label="Drinks (Schnapps, Wine, etc.)" type="textarea" value={s.gifts_drinks} onChange={v => set('gifts_drinks', v)} placeholder="Types, brands, quantities to bring…" rows={3} />
        <Field label="Fabric / Cloth" type="textarea" value={s.gifts_fabric} onChange={v => set('gifts_fabric', v)} placeholder="Kente, wax print, lace pieces and for whom…" rows={3} />
        <Field label="Jewellery" type="textarea" value={s.gifts_jewellery} onChange={v => set('gifts_jewellery', v)} placeholder="Gold, beads, items for the bride and family…" rows={3} />
        <Field label="Food Items" type="textarea" value={s.gifts_food} onChange={v => set('gifts_food', v)} placeholder="Fruits, kola nuts, smoked fish, other traditional items…" rows={3} />
        <Field label="Cash / Envelope" value={s.gifts_cash} onChange={v => set('gifts_cash', v)} placeholder="Amount or arrangement" />
        <Field label="Other Gifts" type="textarea" value={s.gifts_other} onChange={v => set('gifts_other', v)} placeholder="Any additional items expected or planned…" rows={2} />
      </div>

      <div className="card">
        <div className="card-title">Dress Code & Style</div>
        <div className="grid-2">
          <Field label="Groom's Family Dress Code" value={s.dress_groom_family} onChange={v => set('dress_groom_family', v)} placeholder="e.g. Kente, smock, matching fabric…" />
          <Field label="Bride's Family Dress Code" value={s.dress_bride_family} onChange={v => set('dress_bride_family', v)} placeholder="e.g. Ankara print, kente…" />
        </div>
        <Field label="Bride's Outfit" value={s.bride_outfit} onChange={v => set('bride_outfit', v)} placeholder="What the bride will wear…" />
        <Field label="Groom's Outfit" value={s.groom_outfit} onChange={v => set('groom_outfit', v)} placeholder="What the groom will wear…" />
        <Field label="Fabric / Color Theme" value={s.fabric_theme} onChange={v => set('fabric_theme', v)} placeholder="Coordinating colors or fabric for both families…" />
        <Field label="Notes" type="textarea" value={s.notes} onChange={v => set('notes', v)} rows={3} />
      </div>
    </div>
  )
}
