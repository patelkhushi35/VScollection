import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import { apiRequest } from '../services/api'

function AdminLoginPage({ onAuth }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    const form = new FormData(event.currentTarget)
    try {
      const result = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(Object.fromEntries(form.entries())),
      })
      localStorage.setItem('vsc-admin-token', result.token)
      localStorage.setItem('vsc-admin-user', JSON.stringify(result.user))
      onAuth(result.user)
      navigate('/admin')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <main className="form-page">
        <div className="form-intro">
          <p className="eyebrow">VS COLLECTION / STAFF</p>
          <h1>Welcome<br /><em>to the studio.</em></h1>
          <p>Sign in to manage shop orders and their progress.</p>
        </div>
        <form className="form-card" onSubmit={handleSubmit}>
          <h2>Admin sign in</h2>
          <label>Email address<input autoComplete="username" name="email" required type="email" /></label>
          <label>Password<input autoComplete="current-password" name="password" required type="password" /></label>
          {error && <p aria-live="polite" className="form-error">{error}</p>}
          <button className="button button-dark form-submit" disabled={busy} type="submit">
            {busy ? 'Signing in…' : 'Sign in to dashboard'} <ArrowRight size={16} />
          </button>
        </form>
      </main>
      <Footer />
    </>
  )
}

export default AdminLoginPage
