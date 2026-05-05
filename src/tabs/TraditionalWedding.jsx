import { useSection } from '../context/WeddingContext'
import Field from '../components/Field'
import ImageUploader from '../components/ImageUploader'
import KenteStrip from '../components/KenteStrip'

export default function TraditionalWedding() {
  const [s, , set] = useSection('traditional')

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">👑</span>
          <div>
            <div className="tab-title">Traditional Wedding</div>
            <div className="tab-desc">Ghanaian ceremony — kente, bride price, drumming</div>
          </div>
        </div>
      </div>

      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">Event Details <span className="badge badge-ghana">Ghanaian Traditional</span></div>
        <div className="grid-2">
          <Field label="Date" type="date" value={s.date} onChange={v => set('date', v)} />
          <Field label="Time" type="time" value={s.time} onChange={v => set('time', v)} />
        </div>
        <Field label="Venue" value={s.venue} onChange={v => set('venue', v)} placeholder="Ceremony location" />
        <Field label="Venue Address" value={s.venue_address} onChange={v => set('venue_address', v)} />
        <Field label="Expected Guest Count" value={s.guest_count} onChange={v => set('guest_count', v)} />
        <div className="grid-2">
          <Field label="MC" value={s.mc} onChange={v => set('mc', v)} placeholder="Name + contact" />
          <Field label="Officiant / Elder" value={s.officiant} onChange={v => set('officiant', v)} placeholder="Name + contact" />
        </div>
        <div className="grid-2">
          <Field label="Photographer" value={s.photographer} onChange={v => set('photographer', v)} placeholder="Name + contact" />
          <Field label="Videographer" value={s.videographer} onChange={v => set('videographer', v)} placeholder="Name + contact" />
        </div>
      </div>

      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">Outfits</div>
        <div className="subsection">
          <div className="subsection-title">Bride</div>
          <Field label="Kente Outfit (Main Look)" type="textarea" value={s.bride_kente} onChange={v => set('bride_kente', v)} placeholder="Colors, weave style, accessories, headpiece, jewelry, shoes…" rows={3} />
          <Field label="2nd Look" type="textarea" value={s.bride_second_look} onChange={v => set('bride_second_look', v)} placeholder="Change of outfit details — style, color, fabric…" rows={3} />
        </div>
        <div className="sep" />
        <div className="subsection">
          <div className="subsection-title">Groom</div>
          <Field label="Kente / Smock Outfit" type="textarea" value={s.groom_kente} onChange={v => set('groom_kente', v)} placeholder="Colors, style, accessories, sandals…" rows={3} />
        </div>
        <div className="sep" />
        <div className="subsection">
          <div className="subsection-title">Bridal Party Fabric</div>
          <Field label="Bridesmaids Fabric / Color" value={s.bridesmaids_fabric} onChange={v => set('bridesmaids_fabric', v)} placeholder="Kente color, wax print, or lace details…" />
          <Field label="Groomsmen Fabric / Color" value={s.groomsmen_fabric} onChange={v => set('groomsmen_fabric', v)} placeholder="Kente color, smock, or matching details…" />
        </div>
      </div>

      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">Bride Price (Knocking Items)</div>
        <Field label="Items List" type="textarea" value={s.bride_price_items} onChange={v => set('bride_price_items', v)} placeholder="List all bride price items agreed upon — schnapps, bible, cash, fabric, jewellery, kola nuts, etc." rows={5} />
        <Field label="Status" type="select" options={['Not started', 'In progress — sourcing items', 'Items ready', 'Presented at knocking', 'Complete']} value={s.bride_price_status} onChange={v => set('bride_price_status', v)} />
        <Field label="Notes" type="textarea" value={s.bride_price_notes} onChange={v => set('bride_price_notes', v)} rows={2} />
      </div>

      <div className="card">
        <div className="card-title">Food & Drinks</div>
        <Field label="Food Menu" type="textarea" value={s.food_menu} onChange={v => set('food_menu', v)} placeholder="Jollof rice, fufu, kenkey, waakye, fried fish, goat light soup, kontomire, plantain, kelewele…" rows={5} />
        <Field label="Catering By" value={s.catering} onChange={v => set('catering', v)} placeholder="Caterer name + contact" />
        <Field label="Drinks" type="textarea" value={s.drinks} onChange={v => set('drinks', v)} placeholder="Schnapps, palm wine, malt, water, juice, beer…" rows={3} />
        <Field label="Dietary Notes" type="textarea" value={s.dietary_notes} onChange={v => set('dietary_notes', v)} placeholder="Vegetarian, halal, allergy considerations…" rows={2} />
      </div>

      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">Music & Drumming</div>
        <Field label="Drumming Group" value={s.drumming_group} onChange={v => set('drumming_group', v)} placeholder="Group name + contact" />
        <Field label="Drumming Style / Type" value={s.drumming_style} onChange={v => set('drumming_style', v)} placeholder="e.g. Fontomfrom, Kpanlogo, Adowa…" />
        <Field label="DJ / Sound" value={s.dj} onChange={v => set('dj', v)} placeholder="DJ name + contact" />
        <Field label="Live Highlife Band" value={s.band} onChange={v => set('band', v)} placeholder="Band name + contact" />
        <Field label="Music Notes" type="textarea" value={s.music_notes} onChange={v => set('music_notes', v)} placeholder="Specific songs, moments, entrance music, cultural requirements…" rows={3} />
      </div>

      <div className="card">
        <div className="card-title">Decor</div>
        <Field label="Color Scheme" value={s.decor_colors} onChange={v => set('decor_colors', v)} placeholder="e.g. Gold, kente red, green…" />
        <Field label="Floral / Decor Style" type="textarea" value={s.decor_style} onChange={v => set('decor_style', v)} placeholder="Traditional aesthetic, kente fabric panels, tropical flowers, lanterns…" rows={3} />
        <Field label="Decorator / Florist" value={s.decorator} onChange={v => set('decorator', v)} placeholder="Name + contact" />
        <Field label="Decor Notes" type="textarea" value={s.decor_notes} onChange={v => set('decor_notes', v)} rows={2} />
      </div>

      <div className="card">
        <ImageUploader label="👑 Traditional Wedding Inspo" images={s.inspo_images || []} onChange={v => set('inspo_images', v)} sectionKey="traditional-inspo" />
        <Field label="Other Notes" type="textarea" value={s.notes} onChange={v => set('notes', v)} rows={3} />
      </div>
    </div>
  )
}
