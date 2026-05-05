import { useSection } from '../context/WeddingContext'
import Field from '../components/Field'
import PinLock from '../components/PinLock'
import KenteStrip from '../components/KenteStrip'

export default function Engagement() {
  const [s, , set] = useSection('engagement')
  const [sec, , setSec] = useSection('engagement_secret')

  return (
    <div>
      <div className="tab-head">
        <div className="tab-head-row">
          <span className="tab-emoji">💍</span>
          <div>
            <div className="tab-title">Engagement</div>
            <div className="tab-desc">Shared details + a surprise section for the groom</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Shared Details</div>
        <div className="grid-2">
          <Field label="Proposal Date" type="date" value={s.proposal_date} onChange={v => set('proposal_date', v)} />
          <Field label="Ring Style Preference" value={s.ring_style} onChange={v => set('ring_style', v)} placeholder="e.g. Oval solitaire, rose gold…" />
        </div>
        <Field label="Ring Size" value={s.ring_size} onChange={v => set('ring_size', v)} placeholder="e.g. US size 6" />
        <Field label="Proposal Vibe / Dream Setting" type="textarea" value={s.proposal_vibe} onChange={v => set('proposal_vibe', v)} placeholder="Describe the dream proposal atmosphere…" rows={3} />
        <Field label="Hints Dropped (so far)" type="textarea" value={s.hints} onChange={v => set('hints', v)} placeholder="Hints the bride has dropped about her ideal proposal…" rows={3} />
        <Field label="Engagement Party Plans" type="textarea" value={s.party_plans} onChange={v => set('party_plans', v)} placeholder="Ideas for an engagement celebration…" />
        <Field label="Notes" type="textarea" value={s.notes} onChange={v => set('notes', v)} placeholder="Anything else…" />
      </div>

      <div className="card ghana">
        <KenteStrip />
        <div style={{ height: 16 }} />
        <div className="card-title">🔒 Groom's Secret Section</div>
        <p style={{ fontSize: 14, color: '#888', marginBottom: 16 }}>
          The bride has been kept away from this section. Enter the PIN to view or edit proposal plans.
        </p>
        <PinLock>
          <Field label="Exact Proposal Location" value={sec.location} onChange={v => setSec('location', v)} placeholder="Where exactly is it happening?" />
          <Field label="Proposal Date & Time" type="datetime-local" value={sec.datetime} onChange={v => setSec('datetime', v)} />
          <Field label="Ring Details (actual)" type="textarea" value={sec.ring_details} onChange={v => setSec('ring_details', v)} placeholder="Metal, stone, cut, carat, where purchased, order status…" rows={3} />
          <Field label="Who Knows" value={sec.who_knows} onChange={v => setSec('who_knows', v)} placeholder="Family/friends in on the secret…" />
          <Field label="Speech / Vows Draft" type="textarea" value={sec.speech} onChange={v => setSec('speech', v)} placeholder="Draft what you plan to say…" rows={6} />
          <Field label="Logistics & Vendors" type="textarea" value={sec.logistics} onChange={v => setSec('logistics', v)} placeholder="Photographer hiding spot, restaurant reservation, flowers ordered…" rows={3} />
          <Field label="Plan B (if weather/issues)" type="textarea" value={sec.plan_b} onChange={v => setSec('plan_b', v)} placeholder="Backup plan…" />
          <Field label="Notes" type="textarea" value={sec.notes} onChange={v => setSec('notes', v)} />
        </PinLock>
      </div>
    </div>
  )
}
