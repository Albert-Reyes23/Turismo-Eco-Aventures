import heroImg from "../../assets/excursions/punta-cana.webp";
import Reveal from "../ui/Reveal";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[780px] overflow-hidden pt-24 sm:min-h-[820px] lg:min-h-screen">
      <div className="absolute inset-0"><img src={heroImg} alt="Turquoise coast in Punta Cana" className="h-full w-full object-cover object-center"/><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.88)_0%,rgba(0,0,0,.56)_52%,rgba(0,0,0,.25)_100%)]"/><div className="absolute inset-0 bg-[linear-gradient(0deg,#050505_0%,transparent_35%)]"/></div>
      <div className="section-shell relative z-10 flex min-h-[680px] items-end pb-20 pt-24 sm:min-h-[720px] sm:pb-24 lg:min-h-[calc(100vh-6rem)] lg:items-center lg:pb-12">
        <div className="max-w-4xl">
          <Reveal><p className="eyebrow">Punta Cana · Dominican Republic</p></Reveal>
          <Reveal delay={80}><h1 className="display text-balance mt-5 text-[clamp(3.2rem,12vw,7.5rem)] font-semibold text-white">See the island<br/><span className="text-yellow-400">beyond the resort.</span></h1></Reveal>
          <Reveal delay={150}><p className="mt-6 max-w-xl text-base leading-7 text-zinc-200 sm:text-lg sm:leading-8">Small-group excursions, local guides and carefully planned days across the Dominican Republic.</p></Reveal>
          <Reveal delay={220} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#excursions" className="inline-flex items-center justify-center bg-yellow-400 px-5 py-3 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5">Explore excursions <span className="ml-3">↗</span></a>
            <a href="#contact" className="inline-flex items-center justify-center border border-white/25 bg-black/20 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black">Plan your trip</a>
          </Reveal>
          <Reveal delay={300} className="mt-12 grid max-w-2xl grid-cols-3 border-y border-white/18 py-5">
            {[['9K+','travelers'],['98%','satisfaction'],['24/7','support']].map(([n,l])=><div key={l} className="border-r border-white/15 px-3 first:pl-0 last:border-0"><div className="text-xl font-semibold text-white sm:text-2xl">{n}</div><div className="mt-1 text-[11px] uppercase tracking-wider text-zinc-400 sm:text-xs">{l}</div></div>)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
