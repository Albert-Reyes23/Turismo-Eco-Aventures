import Icon from "./Icon";

export default function RatingStars({ label = "5 de 5 estrellas", size = 14 }) {
  return <span className="rating-stars" role="img" aria-label={label}>{Array.from({ length: 5 }, (_, index) => <Icon name="star" size={size} filled key={index}/>)}</span>;
}
