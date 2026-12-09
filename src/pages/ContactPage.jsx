import { useState } from 'react'
import { Mail, MessageCircle, Phone, Send } from 'lucide-react'

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim()
const contactPhone = import.meta.env.VITE_CONTACT_PHONE?.trim()
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')

export default function ContactPage() {
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    if (!contactEmail || !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(contactEmail)) {
      setStatus({
        type: 'error',
        message: 'Le formulaire ne peut pas préparer l’e-mail : une adresse de contact valide doit être configurée pour PlombExpress.',
      })
      return
    }

    const formData = new FormData(form)
    const subject = `Demande de plomberie — ${formData.get('service')}`
    const body = [
      `Nom : ${formData.get('name')}`,
      `E-mail : ${formData.get('email')}`,
      `Téléphone : ${formData.get('phone') || 'Non renseigné'}`,
      `Sujet : ${formData.get('service')}`,
      '',
      'Description :',
      formData.get('message'),
    ].join('\n')

    window.location.href = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus({
      type: 'success',
      message: 'Votre application de messagerie va préparer la demande. Vérifiez le destinataire et le contenu, puis envoyez l’e-mail.',
    })
  }

  return (
    <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-heading">
      <div className="contact-intro">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading">Parlons de<br className="desktop-break" /> votre besoin.</h2>
        <p>Décrivez la situation. Le formulaire prépare un e-mail dans votre application de messagerie ; rien n’est transmis ni conservé par ce site.</p>

        <div className="contact-methods">
          {contactEmail && (
            <a href={`mailto:${contactEmail}`} className="contact-method">
              <span className="contact-method__icon"><Mail size={18} /></span>
              <span><strong>E-mail</strong>{contactEmail}</span>
            </a>
          )}
          {contactPhone && (
            <a href={`tel:${contactPhone.replace(/[^\d+]/g, '')}`} className="contact-method">
              <span className="contact-method__icon"><Phone size={18} /></span>
              <span><strong>Téléphone</strong>{contactPhone}</span>
            </a>
          )}
          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Bonjour PlombExpress, je souhaite vous parler d’une demande de plomberie.')}`}
              className="contact-method"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method__icon"><MessageCircle size={18} /></span>
              <span><strong>WhatsApp</strong>Écrire un message</span>
            </a>
          )}
        </div>
      </div>

      <form className="quote-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <span className="form-kicker">Demande de devis</span>
          <h3>Comment pouvons-nous vous aider ?</h3>
          <p>Les champs marqués d’un astérisque sont obligatoires.</p>
        </div>

        <div className="form-grid">
          <label className="form-field">
            <span>Nom <span aria-hidden="true">*</span></span>
            <input name="name" type="text" autoComplete="name" required minLength={2} maxLength={100} />
          </label>
          <label className="form-field">
            <span>E-mail <span aria-hidden="true">*</span></span>
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
          <label className="form-field">
            <span>Téléphone <span className="field-optional">(facultatif)</span></span>
            <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
          </label>
          <label className="form-field">
            <span>Votre besoin <span aria-hidden="true">*</span></span>
            <select name="service" required defaultValue="">
              <option value="" disabled>Choisir un sujet</option>
              <option>Fuites et réparations</option>
              <option>Canalisations</option>
              <option>Sanitaires et robinetterie</option>
              <option>Chauffe-eau</option>
              <option>Autre demande</option>
            </select>
          </label>
          <label className="form-field form-field--full">
            <span>Votre message <span aria-hidden="true">*</span></span>
            <textarea name="message" rows="5" required minLength={10} maxLength={2000} placeholder="Décrivez le problème ou le projet..." />
          </label>
        </div>

        <label className="consent-field">
          <input name="consent" type="checkbox" required />
          <span>J’accepte que les informations saisies soient utilisées pour préparer cette demande d’e-mail. <span aria-hidden="true">*</span></span>
        </label>

        <div className="form-footer">
          <p>Le site n’envoie pas directement votre demande. Vous gardez la main sur l’envoi depuis votre messagerie.</p>
          <button className="button form-submit" type="submit">Préparer l’e-mail <Send size={16} /></button>
        </div>
        <p className={`form-status form-status--${status.type}`} role={status.type === 'error' ? 'alert' : 'status'} aria-live="polite">
          {status.message}
        </p>
      </form>
    </section>
  )
}
