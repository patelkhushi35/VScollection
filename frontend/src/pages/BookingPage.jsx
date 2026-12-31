import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import Footer from '../components/layout/Footer'
import { services } from '../data/siteContent'
import { apiRequest } from '../services/api'
import { localDateValue } from '../utils/localDateValue'

const WHATSAPP_NUMBER = '917572987816'

function BookingPage() {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setBusy(true)
    const formElement = event.currentTarget
    const form = new FormData(event.currentTarget)
    const appointment = Object.fromEntries(form.entries())
    try {
      await apiRequest('/appointments', {
        method: 'POST',
        body: JSON.stringify(appointment),
      })
      formElement.reset()
      const message = [
        'Hello, I would like to request an appointment.',
        `Name: ${appointment.customerName}`,
        `Email: ${appointment.customerEmail}`,
        `Phone: ${appointment.customerPhone}`,
        `Service: ${appointment.service}`,
        `Preferred date: ${appointment.date}`,
        `Preferred time: ${appointment.time}`,
        appointment.notes ? `Additional details: ${appointment.notes}` : '',
      ].filter(Boolean).join('\n')
      setSuccess('Your request is saved. Opening WhatsApp with your appointment details…')
      window.location.assign(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <main className="booking-layout">
        <div className="booking-aside">
          <p className="eyebrow light-eyebrow">YOUR FIRST STEP</p>
          <h1>Let’s make<br /><em>something yours.</em></h1>
          <p>Tell us a little about what you’re looking for. We’ll follow up to find a time that works.</p>
          <div className="booking-promise"><Check size={17} /><span>A relaxed, no-pressure first conversation.</span></div>
          <div className="booking-promise"><Check size={17} /><span>Bring a reference, or start with a blank page.</span></div>
        </div>
        <form className="form-card booking-form" onSubmit={handleSubmit}>
          <h2>Request an appointment</h2>
          <label>Your name<input autoComplete="name" maxLength="80" name="customerName" required /></label>
          <div className="form-row">
            <label>Email address<input autoComplete="email" name="customerEmail" required type="email" /></label>
            <label>Phone number<input autoComplete="tel" maxLength="24" name="customerPhone" required type="tel" /></label>
          </div>
          <label>What can we help with?
            <select defaultValue="" name="service" required>
              <option disabled value="">Choose a service</option>
              {services.map((service) => <option key={service.number} value={service.title}>{service.title}</option>)}
              <option value="Alterations">Alterations</option>
            </select>
          </label>
          <div className="form-row">
            <label>Preferred date<input min={localDateValue()} name="date" required type="date" /></label>
            <label>Preferred time<select defaultValue="" name="time" required><option disabled value="">Choose a time</option><option>10:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>4:00 PM</option><option>6:00 PM</option></select></label>
          </div>
          <label>Anything else we should know?<textarea maxLength="1000" name="notes" placeholder="Share an idea, a deadline, or a question…" rows="4" /></label>
          {error && <p aria-live="polite" className="form-error">{error}</p>}
          {success && <p aria-live="polite" className="form-success">{success}</p>}
          <button className="button button-dark form-submit" disabled={busy} type="submit">
            {busy ? 'Saving appointment…' : 'Continue to WhatsApp'} <ArrowRight size={16} />
          </button>
        </form>
      </main>
      <Footer />
    </>
  )
}

export default BookingPage
