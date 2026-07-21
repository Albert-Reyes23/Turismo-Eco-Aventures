import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
export default function ExcursionCard({ excursion, index = 0 }) {
  return (
    <Reveal delay={index * 90} className="group border-t border-white/15 pt-5">
      <Link to={`/tour/${excursion.slug}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-zinc-900"><img src={excursion.image} alt={excursion.title} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"/></div>
        <div className="flex items-start justify-between gap-5 pt-5">
          <div><p className="text-xs uppercase tracking-[.14em] text-zinc-500">{excursion.duration}</p><h3 className="mt-2 max-w-sm text-xl font-medium leading-snug text-white transition-colors group-hover:text-yellow-300">{excursion.title}</h3><div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-zinc-400">{excursion.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
          <div className="shrink-0 text-right"><span className="text-xs text-zinc-500">from</span><div className="text-lg font-semibold text-white">${excursion.price}</div></div>
        </div>
      </Link>
    </Reveal>
  );
}
