import { ArrowDown, ArrowRight, Scissors } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import ServiceCard from '../components/common/ServiceCard'
import { gallery, services } from '../data/siteContent'

function Home() {
  return (
    <>
      <main>
        <section className="hero">
          <img
            alt="A richly detailed handcrafted Indian outfit"
            className="hero-image"
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=2200&q=90"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light-eyebrow"><span /> MADE FOR YOUR MOMENTS</p>
            <h1>Wear the feeling<br />of <em>being you.</em></h1>
            <p className="hero-intro">Thoughtful tailoring, beautiful details, and a fit that feels like it was always yours.</p>
            <Link className="button button-light" to="/book">Let’s make something <ArrowRight size={16} /></Link>
          </div>
          <a className="hero-scroll" href="#services"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
          <span className="hero-index">01 / 03</span>
        </section>

        <section className="intro section-shell" id="about">
          <div className="intro-label"><span className="eyebrow">A BETTER KIND OF FIT</span><span className="intro-rule" /></div>
          <div className="intro-copy">
            <h2>Clothes should feel<br />like <em>coming home.</em></h2>
            <div className="intro-description">
              <p>At VS Collection, we believe the best outfits are the ones that feel unmistakably yours. We bring your ideas to life with patient craftsmanship, thoughtful details and a little bit of magic.</p>
              <Link className="text-link" to="/contact">Get to know us <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div className="intro-stats">
            <div><strong>15<span>+</span></strong><span>years of craft</span></div>
            <div><strong>1:1</strong><span>personal fittings</span></div>
            <div><strong>100<span>%</span></strong><span>made for you</span></div>
          </div>
        </section>

        <section className="services-section section-shell" id="services">
          <div className="section-heading">
            <div><p className="eyebrow">MADE WITH INTENTION</p><h2>A good fit for <em>every occasion.</em></h2></div>
            <Link className="text-link" to="/services">Explore all services <ArrowRight size={15} /></Link>
          </div>
          <div className="service-grid">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</div>
        </section>

        <section className="craft-banner">
          <div className="craft-image" role="img" aria-label="Tailoring tools and fabric" />
          <div className="craft-content">
            <p className="eyebrow light-eyebrow">THE VS WAY</p>
            <h2>Not just stitched.<br /><em>Thought through.</em></h2>
            <p>From the first sketch to the final fitting, every detail is a conversation between your vision and our craft.</p>
            <Link className="text-link link-light" to="/book">Start with a conversation <ArrowRight size={15} /></Link>
          </div>
          <span className="craft-stamp"><Scissors size={22} /><span>MADE<br />WITH CARE</span></span>
        </section>

        <section className="gallery-section section-shell">
          <div className="section-heading">
            <div><p className="eyebrow">A FEW THINGS WE’VE MADE</p><h2>Stories in <em>every stitch.</em></h2></div>
            <Link className="text-link" to="/gallery">View the gallery <ArrowRight size={15} /></Link>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <Link className={`gallery-card gallery-card-${index + 1}`} key={item.title} to="/gallery">
                <img alt={item.title} loading="lazy" src={item.image} />
                <span className="gallery-overlay"><span>{item.category}</span><strong>{item.title}</strong></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="appointment-cta">
          <div className="cta-flower">✳</div>
          <p className="eyebrow">YOUR NEXT FAVOURITE OUTFIT STARTS HERE</p>
          <h2>Let’s make it <em>yours.</em></h2>
          <p>Tell us what you have in mind. We’ll take it from there.</p>
          <Link className="button button-dark" to="/book">Book your appointment <ArrowRight size={16} /></Link>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Home
