import { useMemo, useState } from "react";
import { excursions } from "../../data/excursions";
import ExcursionCard from "./ExcursionCard";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Icon from "../ui/Icon";

const filters = ["Todos", "Mar & cultura", "Aventura", "Relax", "Naturaleza"];

export default function ExcursionsSection({ query, favorites, toggleFavorite }) {
  const [filter, setFilter] = useState("Todos");
  const visible = useMemo(() => excursions.filter((tour) => {
    const matchesFilter = filter === "Todos" || tour.category === filter;
    const value = query.trim().toLocaleLowerCase("es");
    return matchesFilter && (!value || `${tour.title} ${tour.location} ${tour.category}`.toLocaleLowerCase("es").includes(value));
  }), [filter, query]);

  return <section id="excursions" className="section-y experiences-section">
    <Container>
      <div className="section-heading-row">
        <SectionTitle subtitle="Experiencias seleccionadas" title={<>Encuentra tu próxima<br/><em>historia.</em></>} description="Tours cuidadosamente elegidos por su belleza, autenticidad y servicio excepcional." />
        <a className="text-link" href="#destinations">Ver todos los tours <Icon name="arrow"/></a>
      </div>
      <div className="filter-row" aria-label="Filtrar excursiones">{filters.map((item) => <button className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>
      {visible.length ? <div className="tour-grid">{visible.map((tour, index) => <ExcursionCard excursion={tour} index={index} key={tour.id} favorite={favorites.includes(tour.id)} onFavorite={() => toggleFavorite(tour.id)} />)}</div> : <div className="empty-state"><Icon name="search" size={30}/><h3>No encontramos esa aventura</h3><p>Prueba con otro destino o selecciona “Todos”.</p><button onClick={() => setFilter("Todos")}>Mostrar todas</button></div>}
    </Container>
  </section>;
}
