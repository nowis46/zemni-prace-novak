import { useState, useRef, useEffect } from 'react'
import { useContent } from '../context/ContentContext.jsx'
import { PhoneIcon, telHref } from './Phone.jsx'
import { MACHINE_FILTER_EVENT } from './Services.jsx'

// Které službě stroj patří (pro filtr). Nové stroje z adminu jsou vidět pod „Vše“.
const TAGS = {
  m1: ['vykopy', 'zakladani'],
  m2: ['vykopy', 'zakladani', 'teren'],
  m3: ['vykopy'],
  m4: ['doprava'],
  m1776656756307: ['teren'],
}
const FILTERS = [
  { id: 'vykopy', key: 'service_1_name' },
  { id: 'doprava', key: 'service_2_name' },
  { id: 'zakladani', key: 'service_3_name' },
  { id: 'teren', key: 'service_4_name' },
]

// Zástupné texty z šablony „Nový stroj“ se na veřejném webu nezobrazují
const PLACEHOLDER = /^(typ stroje|kategorie|štítek|parametr( [12])?|—|-|)$/i
const real = (v) => !PLACEHOLDER.test(String(v || '').trim())

function MachineField({ value, onChange, tag: Tag = 'span', className, isAdmin, placeholder = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current && document.activeElement !== ref.current) {
      ref.current.innerText = value || placeholder
    }
  }, [value, placeholder])

  if (!isAdmin) return <Tag className={className}>{value}</Tag>

  return (
    <Tag
      ref={ref}
      className={`${className || ''} outline-none cursor-text ring-2 ring-dashed ring-primary/30 hover:ring-primary/70 focus:ring-primary transition-all rounded-sm`}
      contentEditable
      suppressContentEditableWarning
      onBlur={(e) => onChange(e.currentTarget.innerText.trim())}
    />
  )
}

function MachineCard({ machine, index, isAdmin, hidden, phone, onFieldChange, onImageChange, onDelete, uploadRaw, allMachines }) {
  const { saveMachines } = useContent()
  const reverse = index % 2 !== 0
  const imgReveal = isAdmin ? '' : reverse ? 'rr' : 'rl'
  const bodyReveal = isAdmin ? '' : reverse ? 'rl' : 'rr'
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef(null)

  const handleFile = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadRaw(`machine_${machine.id}`, file)
      if (url) {
        onImageChange(url)
        // Build updated list explicitly and save — avoids React state timing issues
        const updated = allMachines.map((m) => (m.id === machine.id ? { ...m, image: url } : m))
        await saveMachines(updated)
      }
    } finally {
      setUploading(false)
    }
  }

  const chips = [machine.chip1, machine.chip2]
  const specs = [1, 2].filter((s) => real(machine[`spec${s}_label`]) && real(machine[`spec${s}_value`]))

  return (
    <article className="mrow" hidden={hidden}>
      {isAdmin && (
        <button
          onClick={onDelete}
          className="adm-del bg-error text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:opacity-80 transition-opacity flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-sm">delete</span>
          Smazat stroj
        </button>
      )}

      <div className={`mimg ${imgReveal}`}>
        {isAdmin ? (
          <div className="relative group w-full h-full flex items-center justify-center">
            <img
              src={machine.image || 'https://placehold.co/900x600/eeeef0/837560?text=Klikněte+pro+foto'}
              alt={machine.name}
              className={uploading ? 'opacity-40' : ''}
              loading="lazy"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white gap-2 transition-opacity"
            >
              <span className="material-symbols-outlined text-4xl">photo_camera</span>
              <span className="text-sm font-bold tracking-widest uppercase">{uploading ? 'Nahrávám…' : 'Změnit foto'}</span>
            </button>
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </div>
        ) : (
          <img src={machine.image} alt={machine.name} loading="lazy" />
        )}
      </div>

      <div className={`mbody ${bodyReveal}`}>
        {(isAdmin || chips.some(real)) && (
          <div className="pills">
            {chips.map((c, n) =>
              isAdmin || real(c) ? (
                <MachineField
                  key={n}
                  value={c}
                  onChange={(v) => onFieldChange(n === 0 ? 'chip1' : 'chip2', v)}
                  isAdmin={isAdmin}
                  className={`pill${n === 1 ? ' g' : ''}`}
                  placeholder="Štítek"
                />
              ) : null
            )}
          </div>
        )}

        <MachineField value={machine.name} onChange={(v) => onFieldChange('name', v)} isAdmin={isAdmin} tag="h3" placeholder="Název stroje" />
        <MachineField value={machine.desc} onChange={(v) => onFieldChange('desc', v)} isAdmin={isAdmin} tag="p" placeholder="Popis stroje..." />

        {(isAdmin || specs.length > 0) && (
          <div className="specs">
            {(isAdmin ? [1, 2] : specs).map((s) => (
              <div key={s} className="spec">
                <MachineField
                  value={machine[`spec${s}_label`]}
                  onChange={(v) => onFieldChange(`spec${s}_label`, v)}
                  isAdmin={isAdmin}
                  tag="small"
                  placeholder="Parametr"
                />
                <MachineField
                  value={machine[`spec${s}_value`]}
                  onChange={(v) => onFieldChange(`spec${s}_value`, v)}
                  isAdmin={isAdmin}
                  tag="b"
                  placeholder="—"
                />
              </div>
            ))}
          </div>
        )}

        <a className="btn sm" href={telHref(phone)}>
          <PhoneIcon />
          Zavolat
        </a>
      </div>
    </article>
  )
}

export default function Machines() {
  const { isAdmin, get, getMachines, updateMachines, uploadRaw } = useContent()
  const machines = getMachines()
  const [filter, setFilter] = useState('all')
  const listRef = useRef(null)

  useEffect(() => {
    const onFilter = (e) => setFilter(e.detail)
    window.addEventListener(MACHINE_FILTER_EVENT, onFilter)
    return () => window.removeEventListener(MACHINE_FILTER_EVENT, onFilter)
  }, [])

  // Nově zobrazené řádky se hned „vyjedou“ (jinak by čekaly na scroll)
  useEffect(() => {
    listRef.current?.querySelectorAll('.mrow:not([hidden]) .rl, .mrow:not([hidden]) .rr').forEach((el) => el.classList.add('in'))
  }, [filter])

  const updateField = (id, field, value) =>
    updateMachines(machines.map((m) => (m.id === id ? { ...m, [field]: value } : m)))

  const addMachine = () => {
    updateMachines([
      ...machines,
      {
        id: `m${Date.now()}`,
        name: 'Nový stroj',
        desc: 'Popis stroje — klikněte pro úpravu.',
        image: '',
        chip1: 'Typ stroje',
        chip2: 'Kategorie',
        spec1_label: 'Parametr 1',
        spec1_value: '—',
        spec2_label: 'Parametr 2',
        spec2_value: '—',
      },
    ])
  }

  const removeMachine = (id) => {
    if (!window.confirm('Smazat tento stroj?')) return
    updateMachines(machines.filter((m) => m.id !== id))
  }

  const visible = (m) => filter === 'all' || (TAGS[m.id] || []).includes(filter)

  return (
    <section id="technika" className="sec alt">
      <div className="wrap">
        <h2 className="rv">Vybavení pro každý terén.</h2>
        <p className="lead rv">Špičková technika udržovaná s nejvyšší péčí.</p>

        <div className="filters rv" role="group" aria-label="Filtr techniky">
          <button type="button" className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>Vše</button>
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {get(f.key)}
            </button>
          ))}
        </div>

        <div id="machines" ref={listRef} aria-live="polite">
          {machines.map((m, i) => (
            <MachineCard
              key={m.id}
              machine={m}
              index={i}
              isAdmin={isAdmin}
              hidden={!visible(m)}
              phone={get('contact_phone')}
              onFieldChange={(field, value) => updateField(m.id, field, value)}
              onImageChange={(url) => updateField(m.id, 'image', url)}
              onDelete={() => removeMachine(m.id)}
              uploadRaw={uploadRaw}
              allMachines={machines}
            />
          ))}
        </div>

        {isAdmin && (
          <div className="mt-12 flex justify-center">
            <button onClick={addMachine} className="btn">
              <span className="material-symbols-outlined">add</span>
              Přidat stroj
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
