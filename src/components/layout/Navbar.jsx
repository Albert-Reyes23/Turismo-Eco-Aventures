import { useEffect, useRef, useState } from "react";
import Icon from "../ui/Icon";

const links = [["Experiencias", "excursions"], ["Destinos", "destinations"], ["Por qué nosotros", "about"], ["Opiniones", "reviews"], ["Preguntas", "faq"]];

export default function Navbar({ theme, toggleTheme, favorites }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const firstLink = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) firstLink.current?.focus();
    const escape = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", escape); };
  }, [open]);

  return <header className={`site-header ${scrolled || open ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}>
    <div className="nav-shell">
      <a href="#home" className="brand" aria-label="Eco Adventures, inicio">
        <span className="brand-mark"><span>EA</span></span>
        <span className="brand-copy"><strong>Eco Adventures</strong><small>Punta Cana</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Navegación principal">{links.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav>
      <div className="nav-actions">
        <button className="icon-button desktop-control" onClick={toggleTheme} aria-label={`Activar modo ${theme === "light" ? "oscuro" : "claro"}`}><Icon name={theme === "light" ? "moon" : "sun"} size={18}/></button>
        <a className="favorite-link desktop-control" href="#excursions" aria-label={`${favorites.length} favoritos`}><Icon name="heart" size={18}/>{favorites.length > 0 && <span>{favorites.length}</span>}</a>
        <a href="#contact" className="nav-cta">Reservar</a>
        <button type="button" className="menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Cerrar menú" : "Abrir menú"}><Icon name={open ? "x" : "menu"}/></button>
      </div>
    </div>
    <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <nav aria-label="Navegación móvil">{links.map(([label, id], index) => <a ref={index === 0 ? firstLink : null} href={`#${id}`} key={id} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}<Icon name="arrow"/></a>)}</nav>
      <a className="mobile-book-link" href="#contact" onClick={() => setOpen(false)}>Reservar una experiencia <Icon name="arrow"/></a>
      <a className="mobile-favorites" href="#excursions" onClick={() => setOpen(false)}><Icon name="heart" size={18}/> Favoritos <span>{favorites.length}</span></a>
      <div className="mobile-preferences"><button onClick={toggleTheme}><Icon name={theme === "light" ? "moon" : "sun"}/> {theme === "light" ? "Modo oscuro" : "Modo claro"}</button></div>
    </div>
  </header>;
}
