import Reveal from "./Reveal";
export default function SectionTitle({ subtitle, title, description, align = "left" }) {
  return <Reveal className={`section-title ${align === "center" ? "center" : ""}`}>
    <p className="eyebrow">{subtitle}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}
  </Reveal>;
}
