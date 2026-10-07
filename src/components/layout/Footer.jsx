import Container from "../ui/Container";
import Icon from "../ui/Icon";
export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand">
              <span className="brand-mark">
                <span>EA</span>
              </span>
              <span className="brand-copy">
                <strong>Eco Adventures</strong>
                <small>Punta Cana</small>
              </span>
            </a>
            <p>
              Experiencias auténticas para descubrir República Dominicana más
              allá del resort.
            </p>
            <div className="socials" aria-label="Redes sociales">
              <span title="Instagram" >
                <Icon name="instagram" size={16} />
              </span>
              <span title="Facebook">
                <Icon name="facebook" size={16} />
              </span>
              <span title="Mensajes">
                <Icon name="message" size={16} />
              </span>
            </div>
          </div>
          <div>
            <h3>Explora</h3>
            <a href="#excursions">Experiencias</a>
            <a href="#destinations">Destinos</a>
            <a href="#about">Nosotros</a>
            <a href="#reviews">Opiniones</a>
          </div>
          <div>
            <h3>Ayuda</h3>
            <a href="#faq">Preguntas frecuentes</a>
            <a href="#contact">Contacto</a>
            <span>Cancelación flexible</span>
            <span>Privacidad protegida</span>
          </div>
          <div>
            <h3>Hablemos</h3>
            <a href="tel:+18294219136">+1 (829) 421-9136</a>
            <a href="mailto:info@ecoadventurespc.com">
              info@ecoadventurespc.com
            </a>
            <p>
              Punta Cana
              <br />
              República Dominicana
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 Eco Adventures Punta Cana. Todos los derechos reservados.
          </span>
          <span>
            <Icon name="mapPin" size={15} /> Hecho con cariño en República
            Dominicana
          </span>
        </div>
      </Container>
    </footer>
  );
}
