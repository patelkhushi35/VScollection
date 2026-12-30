import { ArrowRight, Clock3, Shirt } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import PageIntro from '../components/common/PageIntro'

function ContactPage() {
  return (
    <>
      <main>
        <PageIntro
          eyebrow="WE’RE HERE FOR YOU"
          title={<>Let’s start<br /><em>with hello.</em></>}
          text="Questions, ideas, or a fabric you can’t stop thinking about? We’d love to hear from you."
        />
        <section className="contact-layout section-shell">
          <div className="contact-details">
            <p className="eyebrow">COME BY THE STUDIO</p>
            <h2>A little space<br />for big ideas.</h2>
            <p>Visit us for a fitting, a cup of chai, and a good conversation about what you’d like to make.</p>
            <div className="contact-detail"><Clock3 size={17} /><span>Monday – Saturday<br />10:00 AM – 7:00 PM</span></div>
            <a className="contact-detail" href="mailto:hello@vscollection.in"><span className="contact-dot" />hello@vscollection.in</a>
            <a className="contact-detail" href="tel:+919876543210"><span className="contact-dot" />+91 98765 43210</a>
          </div>
          <div className="contact-card">
            <Shirt size={26} strokeWidth={1.4} />
            <p className="eyebrow">NOT SURE WHERE TO BEGIN?</p>
            <h3>That’s what we’re here for.</h3>
            <p>Book a relaxed first conversation. Bring your ideas, your inspiration photos, or just yourself.</p>
            <Link className="button button-dark" to="/book">Book a conversation <ArrowRight size={16} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default ContactPage
