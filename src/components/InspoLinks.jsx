import { useState } from 'react'

export default function InspoLinks({ links = [], onChange, label = 'Inspo Links' }) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')

  const add = () => {
    const trimmed = url.trim()
    if (!trimmed) return
    const href = trimmed.startsWith('http') ? trimmed : 'https://' + trimmed
    onChange([...links, { id: Date.now(), url: href, title: title.trim() || trimmed }])
    setUrl('')
    setTitle('')
  }

  const remove = id => onChange(links.filter(l => l.id !== id))

  return (
    <div className="subsection">
      <div className="subsection-title">🔗 {label}</div>
      {links.length === 0 && <div className="empty-state">No links saved yet — add your first one below.</div>}
      {links.map(l => (
        <div key={l.id} className="inspo-link-row">
          <span className="inspo-link-title">{l.title}</span>
          <a href={l.url} target="_blank" rel="noopener noreferrer">{l.url}</a>
          <button className="btn-danger" onClick={() => remove(l.id)} title="Remove">✕</button>
        </div>
      ))}
      <div className="inspo-add">
        <input
          placeholder="Paste URL…"
          value={url}
          onChange={e => setUrl(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
        />
        <input
          placeholder="Label (optional)"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          style={{ maxWidth: 160 }}
        />
        <button className="btn btn-primary btn-sm" onClick={add}>Add</button>
      </div>
    </div>
  )
}
