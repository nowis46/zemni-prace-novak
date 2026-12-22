import { useNavigate } from 'react-router-dom'
import { useContent } from '../context/ContentContext.jsx'
import { PhoneIcon, telHref } from './Phone.jsx'

export default function Footer() {
  const navigate = useNavigate()
  const { get, isAdmin } = useContent()

  return (
    <>
      <footer>
        <div className="wrap">
          <div>
            <b style={{ color: '#fff', letterSpacing: '-.02em' }} className="copy">Zemní Práce Novák</b>
            <br />
            <span className="copy">© 2024 Zemní práce Novák. Tradice poctivé práce od základů.</span>
          </div>
          <div className="l">
            {['Obchodní podmínky', 'Ochrana osobních údajů', 'Cookies', 'Mapa webu'].map((l) => (
              <a key={l} href="#">{l}</a>
            ))}
            <button type="button" className="gear" onClick={() => navigate('/admin')} title="Správa webu" aria-label="Správa webu">
              ⚙
            </button>
          </div>
        </div>
      </footer>
      {!isAdmin && (
        <div className="mbar">
          <a href={telHref(get('contact_phone'))}>
            <PhoneIcon />
            Zavolat
          </a>
        </div>
      )}
    </>
  )
}
