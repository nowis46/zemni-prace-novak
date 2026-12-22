import { useContent } from '../context/ContentContext.jsx'
import { EditableText, EditableImage } from './admin/Editable.jsx'
import { PhoneIcon, telHref } from './Phone.jsx'

export default function Contact() {
  const { get } = useContent()
  const tel = telHref(get('contact_phone'))

  return (
    <section id="kontakt" className="sec alt">
      <div className="wrap contact">
        <div className="rl">
          <h2>Kontakt.</h2>
          <div className="logo">
            <EditableImage
              contentKey="contact_logo"
              defaultSrc="/assets/machines/Logo.jpeg"
              alt="Novák Jan — Zemní práce"
              loading="lazy"
            />
          </div>
          <dl className="facts">
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href={tel}>
                  <EditableText contentKey="contact_phone" tag="span" />
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${get('contact_email')}`}>
                  <EditableText contentKey="contact_email" tag="span" />
                </a>
              </dd>
            </div>
            <div>
              <dt>Adresa</dt>
              <dd>
                <EditableText contentKey="contact_address" tag="span" />
              </dd>
            </div>
          </dl>
        </div>

        <div className="rr cbox">
          <div className="eyebrow">NAPIŠTE NÁM</div>
          <h3>Připraveni odpovědět na váš dotaz.</h3>
          <p>
            Kontaktujte nás telefonicky nebo e-mailem. Odpovídáme zpravidla do 24 hodin a rádi vám připravíme nezávaznou nabídku.
          </p>
          <a className="btn" href={tel}>
            <PhoneIcon />
            Zavolat nyní
          </a>
        </div>
      </div>
    </section>
  )
}
