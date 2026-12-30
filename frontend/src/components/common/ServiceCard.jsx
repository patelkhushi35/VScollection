function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <div className="service-image">
        <img alt={service.title} loading="lazy" src={service.image} />
        <span className="service-number">{service.number}</span>
      </div>
      <div className="service-copy">
        <div>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
        <span className="service-price">{service.price}</span>
      </div>
    </article>
  )
}

export default ServiceCard
