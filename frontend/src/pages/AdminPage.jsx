import { useEffect, useState } from 'react'
import { ArrowRight, Scissors } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import PageIntro from '../components/common/PageIntro'
import SignInRequired from '../components/common/SignInRequired'
import { orderStatuses } from '../data/siteContent'
import { apiRequest } from '../services/api'

function AdminPage({ user }) {
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (user?.role !== 'admin') return
    apiRequest('/admin/orders')
      .then((result) => setOrders(result.orders))
      .catch((requestError) => setError(requestError.message))
  }, [user])

  async function updateStatus(orderId, status) {
    setError('')
    setNotice('')
    try {
      const result = await apiRequest(`/admin/orders/${orderId}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      })
      setOrders((current) => current.map((order) => order._id === orderId ? result.order : order))
      setNotice('Order status updated.')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  if (user?.role !== 'admin') return <SignInRequired />
  return (
    <>
      <main className="dashboard-page admin-page">
        <PageIntro
          eyebrow="VS COLLECTION / ADMIN"
          title={<>The work<br /><em>behind the craft.</em></>}
          text="A quick view of orders currently moving through the studio."
        />
        <section className="dashboard-content section-shell">
          <div className="admin-heading">
            <h2>Orders <span>{orders.length}</span></h2>
            <Link className="text-link" to="/">View website <ArrowRight size={15} /></Link>
          </div>
          {error && <p className="form-error">{error}</p>}
          {notice && <p className="form-success">{notice}</p>}
          {orders.length === 0 && !error ? (
            <div className="empty-state">
              <Scissors size={28} />
              <h3>It’s a quiet day in the studio.</h3>
              <p>New orders will show up here.</p>
            </div>
          ) : orders.map((order) => (
            <article className="admin-order-row" key={order._id}>
              <div>
                <span className="eyebrow">{order.orderId}</span>
                <h3>{order.customerName || order.customer?.name || 'Customer'} · {order.service}</h3>
                <p>{order.customerEmail || order.customer?.email} · {order.customerPhone || order.customer?.phone} · ₹{Number(order.price).toLocaleString('en-IN')}</p>
              </div>
              <label className="status-select-label">Status
                <select onChange={(event) => updateStatus(order._id, event.target.value)} value={order.status}>
                  {orderStatuses.map((status) => <option key={status}>{status}</option>)}
                </select>
              </label>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}

export default AdminPage
