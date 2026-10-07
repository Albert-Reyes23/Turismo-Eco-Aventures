import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import RatingStars from "../ui/RatingStars";
const reviews = [
  {
    name: "Jessica M.",
    origin: "Miami, Estados Unidos",
    initials: "JM",
    text: "La excursión VIP a Saona superó todo lo que imaginábamos. El equipo fue atento, puntual y cada parada se sintió especial, nunca apresurada.",
  },
  {
    name: "Carlos & Ana",
    origin: "Madrid, España",
    initials: "CA",
    text: "Reservamos desde el hotel y en minutos teníamos todo confirmado. Samaná fue el mejor día de nuestro viaje. Volveríamos sin pensarlo.",
  },
  {
    name: "Sophie L.",
    origin: "Montréal, Canadá",
    initials: "SL",
    text: "Una experiencia auténtica y perfectamente organizada. Nuestro guía conocía la isla de verdad y eso cambió por completo el recorrido.",
  },
];
export default function TestimonialsSection() {
  return (
    <section id="reviews" className="section-y reviews-section">
      <Container>
        <div className="reviews-header">
          <div>
            <p className="eyebrow">Historias reales</p>
            <h2>
              Viajeros que ya
              <br />
              <em>vivieron la isla.</em>
            </h2>
          </div>
          <div className="rating-summary">
            <strong>4.9</strong>
            <div>
              <RatingStars label="4.9 de 5 estrellas" />
              <small>1,284 opiniones verificadas</small>
            </div>
          </div>
        </div>
        <div className="review-grid">
          {reviews.map((review, index) => (
            <Reveal
              key={review.name}
              delay={index * 80}
              className="review-card"
            >
              <RatingStars />
              <blockquote>“{review.text}”</blockquote>
              <footer>
                <span>{review.initials}</span>
                <div>
                  <strong>{review.name}</strong>
                  <small>{review.origin}</small>
                </div>
              </footer>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
