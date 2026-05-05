import { useSection } from '../context/WeddingContext'
import Field from '../components/Field'
import ImageUploader from '../components/ImageUploader'
import StylePills from '../components/StylePills'
import KenteStrip from '../components/KenteStrip'

const STYLE_OPTIONS = [
  'Classic & Elegant',
  'Modern Minimalist',
  'Floral & Romantic',
  'Kente-Inspired',
  'Afrocentric',
  'Vintage / Letterpress',
  'Watercolor',
  'Bold & Colorful',
  'Black & Gold Luxury',
  'Digital Only',
  'Printed & Digital',
]

export default function Invitations() {
  const [s, , set] = useSection('invitations')

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">✉️</span>
          <div>
            <div className="tab-title">Invitations</div>
            <div className="tab-desc">Style, wording, stationery suite</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Invitation Style</div>
        <p style={{ fontSize: 13, color: '#999', marginBottom: 10 }}>Tap the styles that feel right — choose as many as you like.</p>
        <StylePills
          options={STYLE_OPTIONS}
          selected={s.style_tags || []}
          onChange={v => set('style_tags', v)}
        />
        <div style={{ height: 16 }} />
        <Field label="Designer / Stationer" value={s.designer} onChange={v => set('designer', v)} placeholder="Name + contact or Etsy shop" />
        <Field label="Paper Stock / Printing Method" value={s.print_method} onChange={v => set('print_method', v)} placeholder="e.g. Letterpress, digital, foil stamp…" />
        <Field label="Notes on Style" type="textarea" value={s.style_notes} onChange={v => set('style_notes', v)} placeholder="Colors, fonts, elements you love…" rows={3} />
      </div>

      <div className="card">
        <div className="card-title">White Wedding Invitation <span className="badge badge-white">White Wed</span></div>
        <Field label="Wording Draft" type="textarea" value={s.white_wording} onChange={v => set('white_wording', v)} placeholder={`Together with their families\n[Bride's Full Name]\nand\n[Groom's Full Name]\nrequest the honor of your presence\nat their marriage…`} rows={8} />
        <div className="grid-2">
          <Field label="Send Date" type="date" value={s.white_send_date} onChange={v => set('white_send_date', v)} />
          <Field label="RSVP Deadline" type="date" value={s.white_rsvp_date} onChange={v => set('white_rsvp_date', v)} />
        </div>
        <Field label="RSVP Method" value={s.white_rsvp_method} onChange={v => set('white_rsvp_method', v)} placeholder="Online form, email, phone…" />
        <Field label="Total Invites to Send" value={s.white_invite_count} onChange={v => set('white_invite_count', v)} placeholder="Number" />
        <Field label="Dress Code on Invite" value={s.white_dress_code} onChange={v => set('white_dress_code', v)} placeholder="e.g. Black tie optional, cocktail attire…" />
        <Field label="Notes" type="textarea" value={s.white_notes} onChange={v => set('white_notes', v)} rows={2} />
      </div>

      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">Traditional Wedding Invitation <span className="badge badge-ghana">Traditional</span></div>
        <Field label="Wording Draft" type="textarea" value={s.trad_wording} onChange={v => set('trad_wording', v)} placeholder="Draft your traditional wedding invitation wording here — Twi, English, or both…" rows={8} />
        <div className="grid-2">
          <Field label="Send Date" type="date" value={s.trad_send_date} onChange={v => set('trad_send_date', v)} />
          <Field label="RSVP Deadline" type="date" value={s.trad_rsvp_date} onChange={v => set('trad_rsvp_date', v)} />
        </div>
        <Field label="Total Invites to Send" value={s.trad_invite_count} onChange={v => set('trad_invite_count', v)} placeholder="Number" />
        <Field label="Dress Code on Invite" value={s.trad_dress_code} onChange={v => set('trad_dress_code', v)} placeholder="e.g. Kente, Ankara, formal Ghanaian attire…" />
        <Field label="Notes" type="textarea" value={s.trad_notes} onChange={v => set('trad_notes', v)} rows={2} />
      </div>

      <div className="card">
        <div className="card-title">Additional Stationery</div>
        <div className="grid-2">
          <Field label="Save the Dates" value={s.save_the_dates} onChange={v => set('save_the_dates', v)} placeholder="Style, send date, status…" />
          <Field label="Programs / Order of Service" value={s.programs} onChange={v => set('programs', v)} placeholder="Design notes, printer…" />
        </div>
        <div className="grid-2">
          <Field label="Table / Escort Cards" value={s.table_cards} onChange={v => set('table_cards', v)} placeholder="Style, format…" />
          <Field label="Thank You Cards" value={s.thank_you_cards} onChange={v => set('thank_you_cards', v)} placeholder="Design, plan to send by…" />
        </div>
        <Field label="Menus" value={s.menus} onChange={v => set('menus', v)} placeholder="Printed menus style, per table or plated…" />
        <Field label="Other Stationery" type="textarea" value={s.other_stationery} onChange={v => set('other_stationery', v)} placeholder="Wedding website, QR codes, welcome bags tags…" rows={2} />
      </div>

      <div className="card">
        <ImageUploader
          label="✉️ Invitation Inspo Photos"
          images={s.inspo_images || []}
          onChange={v => set('inspo_images', v)}
          sectionKey="invitations-inspo"
        />
      </div>
    </div>
  )
}
