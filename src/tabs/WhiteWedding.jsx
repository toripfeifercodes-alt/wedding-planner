import { useSection } from '../context/WeddingContext'
import Field from '../components/Field'
import ImageUploader from '../components/ImageUploader'

export default function WhiteWedding() {
  const [s, , set] = useSection('white')

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">💒</span>
          <div>
            <div className="tab-title">White Wedding</div>
            <div className="tab-desc">Western ceremony — the full celebration</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Event Details</div>
        <div className="grid-2">
          <Field label="Date" type="date" value={s.date} onChange={v => set('date', v)} />
          <Field label="Time" type="time" value={s.time} onChange={v => set('time', v)} />
        </div>
        <Field label="Ceremony Venue" value={s.venue} onChange={v => set('venue', v)} placeholder="Venue name" />
        <Field label="Venue Address" value={s.venue_address} onChange={v => set('venue_address', v)} />
        <Field label="Reception Venue (if different)" value={s.reception_venue} onChange={v => set('reception_venue', v)} />
        <Field label="Expected Guest Count" value={s.guest_count} onChange={v => set('guest_count', v)} />
        <div className="grid-2">
          <Field label="Officiant" value={s.officiant} onChange={v => set('officiant', v)} placeholder="Name + contact" />
          <Field label="MC" value={s.mc} onChange={v => set('mc', v)} placeholder="Name + contact" />
        </div>
        <div className="grid-2">
          <Field label="Photographer" value={s.photographer} onChange={v => set('photographer', v)} placeholder="Name + contact" />
          <Field label="Videographer" value={s.videographer} onChange={v => set('videographer', v)} placeholder="Name + contact" />
        </div>
        <Field label="Vows Style" type="select" options={['Traditional / Scripted', 'Personal written vows', 'Mix of both', 'Undecided']} value={s.vows_style} onChange={v => set('vows_style', v)} />
        <Field label="Vows Notes / Draft" type="textarea" value={s.vows_notes} onChange={v => set('vows_notes', v)} placeholder="Vow ideas, things you want to include…" rows={4} />
      </div>

      <div className="card">
        <div className="card-title">Bride's Outfits</div>
        <div className="subsection">
          <div className="subsection-title">Wedding Dress</div>
          <div className="grid-2">
            <Field label="Style" value={s.dress_style} onChange={v => set('dress_style', v)} placeholder="e.g. A-line, ballgown, mermaid…" />
            <Field label="Color" value={s.dress_color} onChange={v => set('dress_color', v)} placeholder="e.g. Ivory, champagne, white…" />
          </div>
          <Field label="Designer / Shop" value={s.dress_designer} onChange={v => set('dress_designer', v)} placeholder="Where it's from or being made" />
          <Field label="Status" type="select" options={['Searching', 'Found it!', 'Ordered', 'Fitting scheduled', 'Final fitting done', 'Ready']} value={s.dress_status} onChange={v => set('dress_status', v)} />
          <Field label="Details (neckline, train, lace, beading…)" type="textarea" value={s.dress_details} onChange={v => set('dress_details', v)} rows={3} />
          <Field label="Accessories (veil, shoes, jewelry, headpiece)" type="textarea" value={s.bride_accessories} onChange={v => set('bride_accessories', v)} rows={3} />
        </div>
        <div className="sep" />
        <div className="subsection">
          <div className="subsection-title">Second / Reception Outfit</div>
          <Field label="Second Look" type="textarea" value={s.bride_second_look} onChange={v => set('bride_second_look', v)} placeholder="Mini dress, jumpsuit, color, style details…" rows={3} />
        </div>
      </div>

      <div className="card">
        <div className="card-title">Groom's Outfit</div>
        <div className="grid-2">
          <Field label="Suit Style" value={s.groom_suit} onChange={v => set('groom_suit', v)} placeholder="e.g. Classic black tux, navy suit…" />
          <Field label="Color" value={s.groom_suit_color} onChange={v => set('groom_suit_color', v)} placeholder="e.g. Midnight navy, charcoal…" />
        </div>
        <Field label="Designer / Shop" value={s.groom_suit_shop} onChange={v => set('groom_suit_shop', v)} />
        <Field label="Status" type="select" options={['Searching', 'Found', 'Ordered / Fitted', 'Ready']} value={s.groom_suit_status} onChange={v => set('groom_suit_status', v)} />
        <Field label="Accessories (tie, pocket square, shoes, etc.)" type="textarea" value={s.groom_accessories} onChange={v => set('groom_accessories', v)} rows={2} />
      </div>

      <div className="card">
        <div className="card-title">Music</div>
        <div className="grid-2">
          <Field label="DJ" value={s.dj} onChange={v => set('dj', v)} placeholder="Name + contact" />
          <Field label="Live Band" value={s.band} onChange={v => set('band', v)} placeholder="Name + contact" />
        </div>
        <Field label="First Dance Song" value={s.first_dance} onChange={v => set('first_dance', v)} placeholder="Song + artist" />
        <Field label="Processional Music (Bride's Walk)" value={s.processional} onChange={v => set('processional', v)} placeholder="Song + artist" />
        <Field label="Recessional Music (Exit)" value={s.recessional} onChange={v => set('recessional', v)} placeholder="Song + artist" />
        <Field label="Father-Daughter Dance" value={s.father_daughter} onChange={v => set('father_daughter', v)} placeholder="Song + artist" />
        <Field label="Mother-Son Dance" value={s.mother_son} onChange={v => set('mother_son', v)} placeholder="Song + artist" />
        <Field label="Music Notes / Do Not Play List" type="textarea" value={s.music_notes} onChange={v => set('music_notes', v)} rows={3} />
      </div>

      <div className="card">
        <div className="card-title">Food & Bar</div>
        <Field label="Dinner Style" type="select" options={['Plated dinner', 'Buffet', 'Family style', 'Cocktail hour only', 'Food stations', 'Mix']} value={s.dinner_style} onChange={v => set('dinner_style', v)} />
        <Field label="Cuisine" type="textarea" value={s.cuisine} onChange={v => set('cuisine', v)} placeholder="e.g. Mix of Ghanaian and American, Nigerian fusion, Western only…" rows={2} />
        <Field label="Caterer" value={s.caterer} onChange={v => set('caterer', v)} placeholder="Name + contact" />
        <Field label="Wedding Cake" type="textarea" value={s.cake} onChange={v => set('cake', v)} placeholder="Flavor, tiers, style, designer/bakery…" rows={3} />
        <Field label="Bar Style" type="select" options={['Open bar (full)', 'Beer & wine only', 'Cash bar', 'Dry wedding', 'Champagne toast only']} value={s.bar_style} onChange={v => set('bar_style', v)} />
        <Field label="Signature Cocktail" value={s.signature_cocktail} onChange={v => set('signature_cocktail', v)} placeholder="Name + ingredients" />
        <Field label="Dietary / Allergy Notes" type="textarea" value={s.dietary_notes} onChange={v => set('dietary_notes', v)} rows={2} />
      </div>

      <div className="card">
        <div className="card-title">Decor, Flowers & Lighting</div>
        <div className="grid-2">
          <Field label="Color Palette" value={s.decor_colors} onChange={v => set('decor_colors', v)} placeholder="e.g. Dusty rose, sage, ivory…" />
          <Field label="Overall Vibe" value={s.decor_vibe} onChange={v => set('decor_vibe', v)} placeholder="e.g. Garden romantic, modern glam…" />
        </div>
        <Field label="Florist" value={s.florist} onChange={v => set('florist', v)} placeholder="Name + contact" />
        <Field label="Bridal Bouquet" value={s.bouquet} onChange={v => set('bouquet', v)} placeholder="Flowers, colors, shape, style…" />
        <Field label="Ceremony Floral Details" type="textarea" value={s.ceremony_flowers} onChange={v => set('ceremony_flowers', v)} placeholder="Arch, aisle, pew arrangements…" rows={3} />
        <Field label="Reception Floral / Centerpieces" type="textarea" value={s.reception_flowers} onChange={v => set('reception_flowers', v)} placeholder="Table centerpieces, styling details…" rows={3} />
        <Field label="Lighting" type="textarea" value={s.lighting} onChange={v => set('lighting', v)} placeholder="String lights, candles, uplighting, gobo…" rows={2} />
        <Field label="Decorator / Stylist" value={s.decorator} onChange={v => set('decorator', v)} placeholder="Name + contact" />
        <Field label="Other Decor Notes" type="textarea" value={s.decor_notes} onChange={v => set('decor_notes', v)} rows={3} />
      </div>

      <div className="card">
        <ImageUploader label="💒 White Wedding Inspo" images={s.inspo_images || []} onChange={v => set('inspo_images', v)} sectionKey="white-inspo" />
        <Field label="Other Notes" type="textarea" value={s.notes} onChange={v => set('notes', v)} rows={3} />
      </div>
    </div>
  )
}
