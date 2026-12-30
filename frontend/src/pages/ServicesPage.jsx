import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import PageIntro from '../components/common/PageIntro'
import ServiceCard from '../components/common/ServiceCard'
import { services } from '../data/siteContent'

function ServicesPage() {
  return (
    <>
      <main>
        <PageIntro
          eyebrow="MADE WITH INTENTION"
          title={<>A good fit for<br /><em>every occasion.</em></>}
          text="Whether you know exactly what you want or need a little inspiration, we’ll help you find the right fit."
        />
        <section className="services-section section-shell inner-services">
          <div className="service-grid">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</div>
          <div className="service-note">
            <Sparkles size={18} />
            <p>Have something else in mind? We love a one-of-a-kind project.</p>
            <Link className="text-link" to="/book">Tell us about it <ArrowRight size={15} /></Link>
          </div>
        </section>
        <section className="appointment-cta compact-cta">
          <p className="eyebrow">LET’S TALK DETAILS</p>
          <h2>Your idea, <em>our craft.</em></h2>
          <div className="cta-actions">
            <Link className="button button-dark" to="/book">Book a fitting <ArrowRight size={16} /></Link>
            <Link className="text-link" to="/order">Start an order <ArrowRight size={15} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default ServicesPage
