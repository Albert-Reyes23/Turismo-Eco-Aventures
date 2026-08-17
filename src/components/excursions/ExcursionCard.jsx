import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";

export default function ExcursionCard({ excursion, index = 0, favorite, onFavorite }) {
  return <Reveal delay={index * 65} className="tour-card">
    <div className="tour-image-wrap">
      <Link to={`/tour/${excursion.slug}`} aria-label={`Ver ${excursion.title}`}><img src={excursion.image} alt={excursion.title} loading="lazy" sizes="(max-width: 720px) calc(100vw - 20px), (max-width: 1000px) 50vw, 33vw" /></Link>
      <span className="tour-category">{excursion.category}</span>
      <button className={`heart-button ${favorite ? "active" : ""}`} onClick={onFavorite} aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"} aria-pressed={favorite}><Icon name="heart" size={19} filled={favorite}/></button>
    </div>
    <div className="tour-card-body">
      <div className="tour-meta"><span><Icon name="mapPin" size={14}/>{excursion.location}</span><span><Icon name="star" size={14} filled/>{excursion.rating} <small>({excursion.reviews})</small></span></div>
      <Link to={`/tour/${excursion.slug}`}><h3>{excursion.title}</h3></Link>
      <p>{excursion.description}</p>
      <div className="tour-card-footer"><span className="duration"><Icon name="clock" size={16}/>{excursion.duration}</span><span className="price"><small>Desde</small><strong>US${excursion.price}</strong><small>/ persona</small></span></div>
      <Link className="card-action" to={`/tour/${excursion.slug}`}>Ver experiencia <Icon name="arrow" size={17}/></Link>
    </div>
  </Reveal>;
}
