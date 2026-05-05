const DEFAULT_ROW = () => ({ id: Date.now() + Math.random(), name: '', role: '', contact: '', outfitSorted: false, notes: '' })

export default function PartyTable({ rows = [], onChange, columns, title }) {
  const cols = columns || ['name', 'role', 'contact', 'outfitSorted', 'notes']

  const update = (id, field, val) => {
    onChange(rows.map(r => r.id === id ? { ...r, [field]: val } : r))
  }

  const addRow = () => onChange([...rows, DEFAULT_ROW()])
  const removeRow = id => onChange(rows.filter(r => r.id !== id))

  const colLabels = {
    name: 'Name', role: 'Role', contact: 'Contact',
    outfitSorted: 'Outfit ✓', notes: 'Notes'
  }

  return (
    <div className="subsection">
      {title && <div className="subsection-title">{title}</div>}
      {rows.length === 0
        ? <div className="empty-state">No entries yet.</div>
        : (
          <div className="party-table-wrap">
            <table className="party-table">
              <thead>
                <tr>
                  {cols.map(c => <th key={c}>{colLabels[c] || c}</th>)}
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.id}>
                    {cols.map(c => (
                      <td key={c}>
                        {c === 'outfitSorted'
                          ? <input type="checkbox" checked={!!r[c]} onChange={e => update(r.id, c, e.target.checked)} />
                          : <input value={r[c] || ''} onChange={e => update(r.id, c, e.target.value)} placeholder={colLabels[c]} />
                        }
                      </td>
                    ))}
                    <td>
                      <button className="btn-danger" onClick={() => removeRow(r.id)} title="Remove row">✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
      <button className="btn-dashed" onClick={addRow}>+ Add Person</button>
    </div>
  )
}
