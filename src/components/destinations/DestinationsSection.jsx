import { destinations } from "../../data/destinations";
import DestinationCard from "./DestinationCard";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
export default function DestinationsSection(){ return <section id="destinations" className="section-y border-y border-white/10 bg-[#0a0a0a]"><Container><SectionTitle subtitle="The island" title="Four places. Four different rhythms." description="From quiet fishing villages to wide-open beaches, each destination offers its own version of the Caribbean."/><div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{destinations.map((d,i)=><DestinationCard key={d.id} destination={d} index={i}/>)}</div></Container></section>; }
