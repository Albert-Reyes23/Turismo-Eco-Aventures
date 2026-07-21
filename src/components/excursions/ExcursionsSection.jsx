import { excursions } from "../../data/excursions";
import ExcursionCard from "./ExcursionCard";
import SectionTitle from "../ui/SectionTitle";
import Container from "../ui/Container";
export default function ExcursionsSection() { return <section id="excursions" className="section-y bg-[#050505]"><Container><SectionTitle subtitle="Selected experiences" title="Days worth remembering." description="A concise collection of island experiences chosen for scenery, local character and smooth logistics."/><div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">{excursions.map((x,i)=><ExcursionCard key={x.id} excursion={x} index={i}/>)}</div></Container></section>; }
