import { EditableText } from './admin/Editable.jsx'

const nums = ['01', '02', '03', '04']
const filters = ['vykopy', 'doprava', 'zakladani', 'teren']

export const MACHINE_FILTER_EVENT = 'machine-filter'

export default function Services() {
  const showTech = (f) => {
    window.dispatchEvent(new CustomEvent(MACHINE_FILTER_EVENT, { detail: f }))
    document.querySelector('#technika')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="sluzby" className="sec band">
      <div className="wrap">
        <EditableText contentKey="services_label" tag="div" className="eyebrow rv" />
        <EditableText contentKey="services_h2" tag="h2" className="rv" />
        <div className="services">
          {nums.map((num, i) => (
            <article key={num} className="svc rv" style={{ '--d': `${i * 0.1}s` }}>
              <span className="n">{num}</span>
              <EditableText contentKey={`service_${i + 1}_name`} tag="h3" />
              <EditableText contentKey={`service_${i + 1}_desc`} tag="p" />
              <button type="button" className="link" onClick={() => showTech(filters[i])}>
                Zobrazit techniku <span aria-hidden="true">→</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
