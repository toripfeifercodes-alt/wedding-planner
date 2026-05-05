import { useSection } from '../context/WeddingContext'
import Field from '../components/Field'
import PartyTable from '../components/PartyTable'
import KenteStrip from '../components/KenteStrip'

export default function BridalParty() {
  const [s, , set] = useSection('bridal')

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">👰</span>
          <div>
            <div className="tab-title">Bridal Party</div>
            <div className="tab-desc">MOH, Best Man, Bridesmaids & Groomsmen</div>
          </div>
        </div>
      </div>

      {/* MOH */}
      <div className="card">
        <div className="card-title">Maid of Honour</div>
        <div className="grid-2">
          <Field label="Name" value={s.moh_name} onChange={v => set('moh_name', v)} />
          <Field label="Contact" value={s.moh_contact} onChange={v => set('moh_contact', v)} />
        </div>
        <Field label="Notes / Responsibilities" type="textarea" value={s.moh_notes} onChange={v => set('moh_notes', v)} placeholder="What she's in charge of, anything special…" rows={2} />

        <div className="sep" />
        <div className="subsection-title" style={{ fontSize: 15 }}>MOH — White Wedding Outfit</div>
        <div className="grid-2">
          <Field label="Dress Style" value={s.moh_white_style} onChange={v => set('moh_white_style', v)} placeholder="e.g. Off-shoulder midi" />
          <Field label="Color" value={s.moh_white_color} onChange={v => set('moh_white_color', v)} placeholder="e.g. Dusty rose" />
        </div>
        <Field label="Designer / Shop" value={s.moh_white_shop} onChange={v => set('moh_white_shop', v)} />
        <Field label="Accessories" value={s.moh_white_accessories} onChange={v => set('moh_white_accessories', v)} placeholder="Shoes, jewelry, hair…" />
        <Field label="Status" type="select" options={['Searching', 'Ordered', 'Fitting done', 'Ready']} value={s.moh_white_status} onChange={v => set('moh_white_status', v)} />

        <div className="sep" />
        <div className="subsection-title" style={{ fontSize: 15 }}>MOH — Traditional Wedding Outfit</div>
        <div className="grid-2">
          <Field label="Kente / Fabric Color" value={s.moh_trad_color} onChange={v => set('moh_trad_color', v)} placeholder="e.g. Green and gold kente" />
          <Field label="Style" value={s.moh_trad_style} onChange={v => set('moh_trad_style', v)} placeholder="e.g. Wrap dress, two-piece…" />
        </div>
        <Field label="Headpiece / Accessories" value={s.moh_trad_accessories} onChange={v => set('moh_trad_accessories', v)} placeholder="Duku, beads, headwrap style…" />
        <Field label="Status" type="select" options={['Not started', 'Fabric sourced', 'With tailor', 'Fitting done', 'Ready']} value={s.moh_trad_status} onChange={v => set('moh_trad_status', v)} />
      </div>

      {/* Best Man */}
      <div className="card">
        <div className="card-title">Best Man</div>
        <div className="grid-2">
          <Field label="Name" value={s.bestman_name} onChange={v => set('bestman_name', v)} />
          <Field label="Contact" value={s.bestman_contact} onChange={v => set('bestman_contact', v)} />
        </div>
        <div className="grid-2">
          <Field label="White Wedding Outfit" value={s.bestman_white_outfit} onChange={v => set('bestman_white_outfit', v)} placeholder="Suit color, style…" />
          <Field label="Traditional Outfit" value={s.bestman_trad_outfit} onChange={v => set('bestman_trad_outfit', v)} placeholder="Kente, smock, fabric…" />
        </div>
        <Field label="Outfit Status" type="select" options={['Not sorted', 'In progress', 'Ready']} value={s.bestman_outfit_status} onChange={v => set('bestman_outfit_status', v)} />
        <Field label="Notes" type="textarea" value={s.bestman_notes} onChange={v => set('bestman_notes', v)} placeholder="Speech, logistics, responsibilities…" rows={2} />
      </div>

      {/* Bridesmaids — White Wedding */}
      <div className="card">
        <div className="card-title">Bridesmaids — White Wedding <span className="badge badge-white">White Wed</span></div>
        <div className="subsection">
          <div className="subsection-title">Dress Details (all bridesmaids)</div>
          <div className="grid-2">
            <Field label="Dress Style" value={s.bm_white_style} onChange={v => set('bm_white_style', v)} placeholder="e.g. Spaghetti strap midi" />
            <Field label="Color" value={s.bm_white_color} onChange={v => set('bm_white_color', v)} placeholder="e.g. Sage green" />
          </div>
          <Field label="Designer / Shop" value={s.bm_white_shop} onChange={v => set('bm_white_shop', v)} />
          <Field label="Accessories (shoes, jewelry)" value={s.bm_white_accessories} onChange={v => set('bm_white_accessories', v)} />
        </div>
        <PartyTable
          title="Bridesmaids List"
          rows={s.bridesmaids_white || []}
          onChange={v => set('bridesmaids_white', v)}
        />
      </div>

      {/* Bridesmaids — Traditional */}
      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">Bridesmaids — Traditional Wedding <span className="badge badge-ghana">Traditional</span></div>
        <div className="subsection">
          <div className="subsection-title">Kente / Fabric Details (all bridesmaids)</div>
          <div className="grid-2">
            <Field label="Fabric / Kente Color" value={s.bm_trad_fabric} onChange={v => set('bm_trad_fabric', v)} placeholder="e.g. Red and gold kente" />
            <Field label="Style" value={s.bm_trad_style} onChange={v => set('bm_trad_style', v)} placeholder="e.g. Wrap dress, two-piece kaba and slit" />
          </div>
          <Field label="Headpiece / Accessories" value={s.bm_trad_accessories} onChange={v => set('bm_trad_accessories', v)} placeholder="Duku, headwrap, beads…" />
          <Field label="Tailor" value={s.bm_trad_tailor} onChange={v => set('bm_trad_tailor', v)} placeholder="Tailor name + contact" />
        </div>
        <PartyTable
          title="Bridesmaids List"
          rows={s.bridesmaids_trad || []}
          onChange={v => set('bridesmaids_trad', v)}
        />
      </div>

      {/* Groomsmen */}
      <div className="card">
        <div className="card-title">Groomsmen</div>
        <div className="subsection">
          <div className="subsection-title">Outfit Details</div>
          <div className="grid-2">
            <Field label="White Wedding Suit" value={s.gm_white_suit} onChange={v => set('gm_white_suit', v)} placeholder="Color, style…" />
            <Field label="Traditional Outfit" value={s.gm_trad_outfit} onChange={v => set('gm_trad_outfit', v)} placeholder="Kente, smock, fabric color…" />
          </div>
        </div>
        <PartyTable
          title="Groomsmen List"
          rows={s.groomsmen || []}
          onChange={v => set('groomsmen', v)}
        />
      </div>

      <div className="card">
        <div className="card-title">Other Key Roles</div>
        <Field label="Flower Girl(s)" value={s.flower_girls} onChange={v => set('flower_girls', v)} placeholder="Names + ages" />
        <Field label="Ring Bearer" value={s.ring_bearer} onChange={v => set('ring_bearer', v)} placeholder="Name + age" />
        <Field label="Page Boys" value={s.page_boys} onChange={v => set('page_boys', v)} placeholder="Names + ages" />
        <Field label="Ushers" value={s.ushers} onChange={v => set('ushers', v)} placeholder="Names + contacts" />
        <Field label="Notes" type="textarea" value={s.notes} onChange={v => set('notes', v)} rows={2} />
      </div>
    </div>
  )
}
