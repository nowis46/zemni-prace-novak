import { EditableText } from './admin/Editable.jsx'

export default function About() {
  return (
    <section id="onas" className="sec statement">
      <div className="wrap">
        <div className="grid">
          <div className="rl">
            <EditableText contentKey="about_label" tag="div" className="eyebrow" />
            <EditableText contentKey="about_h2" tag="h2" />
          </div>
          <EditableText contentKey="about_body" tag="p" className="rr" />
        </div>
        <div className="stats">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rv" style={{ '--d': `${(i - 1) * 0.12}s` }}>
              <EditableText contentKey={`stat_${i}_value`} tag="b" />
              <EditableText contentKey={`stat_${i}_label`} tag="span" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
