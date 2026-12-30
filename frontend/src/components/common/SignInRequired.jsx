import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function AdminSignInRequired() {
  return (
    <main className="required-page">
      <div>
        <p className="eyebrow">ADMIN ACCESS</p>
        <h1>One little<br /><em>thing first.</em></h1>
        <p>Please sign in to access the shop dashboard.</p>
        <Link className="button button-dark" to="/admin/login">Admin sign in <ArrowRight size={16} /></Link>
      </div>
    </main>
  )
}

export default AdminSignInRequired
