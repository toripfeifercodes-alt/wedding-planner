export default function StylePills({ options, selected = [], onChange }) {
  const toggle = opt => {
    if (selected.includes(opt)) onChange(selected.filter(s => s !== opt))
    else onChange([...selected, opt])
  }

  return (
    <div className="pill-wrap">
      {options.map(opt => (
        <div
          key={opt}
          className={`pill${selected.includes(opt) ? ' on' : ''}`}
          onClick={() => toggle(opt)}
        >
          {opt}
        </div>
      ))}
    </div>
  )
}
