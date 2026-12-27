import FAQItem from "./FAQItem";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";
const faqs = [
  {
    question: "¿Ofrecen recogida en el hotel?",
    answer:
      "Sí. Coordinamos recogidas en la mayoría de hoteles de Punta Cana, Bávaro, Cap Cana, Uvero Alto, La Romana y Bayahibe. La hora exacta se confirma el día anterior.",
  },
  {
    question: "¿Cuál es la política de cancelación?",
    answer:
      "Puedes cancelar sin cargos hasta 24 horas antes de la salida. las experiencias privadas o estacionales pueden tener condiciones distintas, siempre visibles antes de reservar.",
  },
  {
    question: "¿Las excursiones son aptas para niños?",
    answer:
      "Muchas sí. Siempre en cada experiencia indicamos la edad recomendada y nuestro equipo puede ayudarte a elegir la opción más cómoda para tu familia.",
  },
  {
    question: "¿Cómo confirmo mi reserva?",
    answer:
      "Envíanos tu solicitud por  WhatsApp. Confirmaremos disponibilidad, horario de recogida y un enlace de pago seguro antes de procesar tu reserva.",
  },
];
export default function FAQSection() {
  return (
    <section id="faq" className="section-y faq-section">
      <Container>
        <div className="faq-layout">
          <Reveal>
            <p className="eyebrow">Antes de viajar</p>
            <h2>
              Todo claro,
              <br />
              <em>desde el inicio.</em>
            </h2>
            <p>
              ¿Tienes otra pregunta? Nuestro equipo responde normalmente en
              menos de 10 minutos.
            </p>
            <a
              href="https://wa.me/18294219136"
              target="_blank"
              rel="noreferrer"
            >
              Hablar con un asesor <Icon name="arrow" size={16} />
            </a>
          </Reveal>
          <Reveal className="faq-list">
            {faqs.map((faq, index) => (
              <FAQItem number={`0${index + 1}`} key={faq.question} {...faq} />
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
