import heroImg from "../../assets/hero-premium.jpg";
import Icon from "../ui/Icon";
import RatingStars from "../ui/RatingStars";

export default function Hero({ query, setQuery }) {
  const submit = (event) => { event.preventDefault(); document.querySelector("#excursions")?.scrollIntoView({ behavior: "smooth" }); };
  return <section id="home" className="hero">
    <img className="hero-image" src={heroImg} alt="Catamarán frente a una costa tropical de República Dominicana" fetchPriority="high" sizes="100vw" />
    <div className="hero-overlay" />
    <div className="hero-content section-shell">
      <div className="hero-copy reveal is-visible">
        <div className="hero-kicker"><span>Descubre República Dominicana</span><span className="line"/></div>
        <h1>El Caribe que<br/><em>no se olvida.</em></h1>
        <p>Experiencias seleccionadas, atención local y cada detalle resuelto para que tú solo te dediques a vivirlo.</p>
        <form className="search-panel" onSubmit={submit} role="search">
          <div className="search-field"><Icon name="search"/><label htmlFor="hero-search"><span>¿A dónde quieres ir?</span><input id="hero-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Saona, Samaná, Punta Cana..."/></label></div>
          <div className="search-divider"/>
          <div className="search-hint"><Icon name="calendar"/><span><small>Cuándo</small>Elige tu fecha</span></div>
          <button type="submit"><span>Explorar tours</span><Icon name="arrow"/></button>
        </form>
        <div className="hero-trust">
          <div className="avatars" aria-hidden="true"><span>JM</span><span>AL</span><span>SC</span></div>
          <div><RatingStars label="4.9 de 5 estrellas" size={13}/><strong>4.9</strong><small> por más de 1,200 viajeros</small></div>
          <span className="trust-divider"/>
          <div className="hero-stat"><strong>9K+</strong><small>aventuras cada año</small></div>
        </div>
      </div>
    </div>
    <a className="scroll-cue" href="#excursions" aria-label="Ver experiencias"><span>Explorar</span><i/></a>
  </section>;
}
