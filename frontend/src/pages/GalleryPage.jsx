import Footer from '../components/layout/Footer'
import PageIntro from '../components/common/PageIntro'
import { gallery } from '../data/siteContent'

function GalleryPage() {
  return (
    <>
      <main>
        <PageIntro
          eyebrow="A FEW THINGS WE’VE MADE"
          title={<>Stories in<br /><em>every stitch.</em></>}
          text="A little inspiration from the pieces we’ve had the joy of making. Yours could be next."
        />
        <section className="gallery-section section-shell inner-gallery">
          <div className="gallery-grid gallery-page-grid">
            {gallery.map((item, index) => (
              <div className={`gallery-card gallery-card-${index + 1}`} key={item.title}>
                <img alt={item.title} loading="lazy" src={item.image} />
                <span className="gallery-overlay"><span>{item.category}</span><strong>{item.title}</strong></span>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default GalleryPage
