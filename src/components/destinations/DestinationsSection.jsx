import { destinations } from "../../data/destinations";
import DestinationCard from "./DestinationCard";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
export default function DestinationsSection(){return <section id="destinations" className="section-y destinations-section"><Container><SectionTitle subtitle="Explora la isla" title={<>Cuatro destinos.<br/><em>Infinitas emociones.</em></>} description="Del azul imposible de Saona a la naturaleza exuberante de Samaná."/><div className="destination-grid">{destinations.map((destination,index)=><DestinationCard key={destination.id} destination={destination} index={index}/>)}</div></Container></section>}
