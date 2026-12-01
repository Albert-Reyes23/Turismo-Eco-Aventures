import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/hero/Hero";
import ExcursionsSection from "../components/excursions/ExcursionsSection";
import DestinationsSection from "../components/destinations/DestinationsSection";
import WhyChooseUs from "../components/features/WhyChooseUs";
import TestimonialsSection from "../components/testimonials/TestimonialsSection";
import FAQSection from "../components/faq/FAQSection";
import ContactSection from "../components/contact/ContactSection";
import Icon from "../components/ui/Icon";

export default function Home() {
  const [theme, setTheme] = useState(() => localStorage.getItem("me-theme") || "light");
  const [query, setQuery] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem("me-favorites") || "[]"));

  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("me-theme", theme); }, [theme]);
  useEffect(() => localStorage.setItem("me-favorites", JSON.stringify(favorites)), [favorites]);
  useEffect(() => { const onScroll = () => setShowTop(window.scrollY > 900); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);

  const actions = useMemo(() => ({
    theme, query, favorites,
    toggleTheme: () => setTheme((value) => value === "light" ? "dark" : "light"),
    setQuery,
    toggleFavorite: (id) => setFavorites((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]),
  }), [theme, query, favorites]);

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <Navbar {...actions} />
    <main id="contenido">
      <Hero {...actions} />
      <ExcursionsSection {...actions} />
      <DestinationsSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </main>
    <Footer />
    <button className={`back-to-top ${showTop ? "visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Volver arriba"><Icon name="chevron" size={19}/></button>
    <a className="whatsapp-float" href="https://wa.me/18294219136?text=Hola%20Eco%20Adventures,%20quiero%20planificar%20una%20excursión" target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><Icon name="whatsapp" size={24}/><span>¿Te ayudamos?</span></a>
  </>;
}
