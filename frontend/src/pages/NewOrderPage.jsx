import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Footer from '../components/layout/Footer'
import PageIntro from '../components/common/PageIntro'
import { apiRequest } from '../services/api'
import { localDateValue } from '../utils/localDateValue'

function NewOrderPage() {
  const [availableServices, setAvailableServices] = useState([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [orderId, setOrderId] = useState('')

  useEffect(() => {
    apiRequest('/services')
      .then((result) => setAvailableServices(result.services))
      .catch((requestError) => setError(requestError.message))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    const formElement = event.currentTarget
    const form = new FormData(event.currentTarget)
    const formValues = Object.fromEntries(form.entries())
    const measurements = Object.fromEntries(
      ['bust', 'waist', 'hip', 'length']
        .filter((key) => formValues[key])
        .map((key) => [key, Number(formValues[key])]),
    )
    if (formValues.measurementNotes) measurements.notes = formValues.measurementNotes

    try {
      const result = await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify({
          service: formValues.service,
          customerName: formValues.customerName,
          customerEmail: formValues.customerEmail,
          customerPhone: formValues.customerPhone,
          deliveryDate: formValues.deliveryDate || undefined,
          measurements,
        }),
      })
      setOrderId(result.order.orderId)
      formElement.reset()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <main className="dashboard-page">
        <PageIntro
          eyebrow="MADE ESPECIALLY FOR YOU"
          title={<>Your idea,<br /><em>beautifully made.</em></>}
          text="Choose a service and share any measurements you already have. We’ll confirm the details with you before we begin."
        />
        <section className="order-form-wrap">
          <form className="form-card order-form" onSubmit={handleSubmit}>
            <h2>Start an order</h2>
            {orderId && <p aria-live="polite" className="form-success">Request received — your order number is {orderId}. We’ll be in touch soon.</p>}
            <div className="form-row">
              <label>Your name<input autoComplete="name" maxLength="80" name="customerName" required /></label>
              <label>Phone number<input autoComplete="tel" maxLength="24" name="customerPhone" required type="tel" /></label>
            </div>
            <label>Email address<input autoComplete="email" name="customerEmail" required type="email" /></label>
            <label>Choose a service
              <select defaultValue="" name="service" required>
                <option disabled value="">Select a service</option>
                {availableServices.map((service) => (
                  <option key={service._id} value={service._id}>{service.name} · ₹{Number(service.price).toLocaleString('en-IN')}</option>
                ))}
              </select>
            </label>
            {error && <p aria-live="polite" className="form-error">{error}</p>}
            <p className="form-hint">Measurements are optional. We’ll confirm the fit with you before starting.</p>
            <div className="form-row">
              <label>Bust (in)<input min="0" name="bust" step="0.1" type="number" /></label>
              <label>Waist (in)<input min="0" name="waist" step="0.1" type="number" /></label>
            </div>
            <div className="form-row">
              <label>Hip (in)<input min="0" name="hip" step="0.1" type="number" /></label>
              <label>Garment length (in)<input min="0" name="length" step="0.1" type="number" /></label>
            </div>
            <label>Measurement notes<textarea maxLength="1000" name="measurementNotes" placeholder="Any fit preferences or notes…" rows="3" /></label>
            <label>Preferred delivery date<input min={localDateValue()} name="deliveryDate" type="date" /></label>
            <button className="button button-dark form-submit" disabled={busy || availableServices.length === 0} type="submit">
              {busy ? 'Sending request…' : 'Request this order'} <ArrowRight size={16} />
            </button>
          </form>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default NewOrderPage
