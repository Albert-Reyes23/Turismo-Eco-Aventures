import Reveal from "./Reveal";
export default function SectionTitle({ subtitle, title, description, align = "left" }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}>
      <p className="eyebrow">{subtitle}</p>
      <h2 className="display mt-4 text-4xl font-semibold text-white sm:text-5xl md:text-6xl">{title}</h2>
      {description && <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">{description}</p>}
    </Reveal>
  );
}
