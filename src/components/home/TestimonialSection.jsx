const testimonial = {
  numero: '99',
  quote: '"Cada detalle en Essencial está pensado para brindarte una experiencia de bienestar, relajación y autocuidado. Queremos que cada visita sea un momento para desconectarte, disfrutar y dedicarte tiempo a ti"',
}

export default function TestimonialSection() {
  return (
    <section className="testimonial" aria-label="Testimonios">
      <div className="container">
        <div className="testimonial__inner">
          <span className="testimonial__number" aria-hidden="true">{testimonial.numero}</span>
          <blockquote className="testimonial__quote">
            <p>{testimonial.quote}</p>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
