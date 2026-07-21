import { useEffect, useState } from "react";

const links = [["Excursions","excursions"],["Destinations","destinations"],["About","about"],["FAQ","faq"],["Contact","contact"]];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${scrolled ? "border-b border-white/10 bg-black/70 shadow-[0_12px_40px_rgba(0,0,0,.24)] backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}>
      <div className="section-shell flex h-16 items-center justify-between md:h-[4.5rem]">
        <a href="#home" aria-label="Eco Adventures home" className="inline-flex items-center gap-3">
          <span className="grid size-8 place-items-center border border-yellow-400/40 bg-yellow-400 text-[10px] font-black text-black">EA</span>
          <span className="text-sm font-semibold tracking-[.08em] text-white">ECO ADVENTURES</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {links.map(([label,id]) => <a key={id} href={`#${id}`} className="text-sm text-zinc-300 transition-colors hover:text-white">{label}</a>)}
        </nav>
        <a href="#contact" className="hidden border border-yellow-400 bg-yellow-400 px-4 py-2 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5 md:inline-flex">Book a tour</a>
        <button onClick={() => setOpen(v=>!v)} aria-expanded={open} aria-label="Toggle menu" className="grid size-10 place-items-center border border-white/15 text-white md:hidden">
          <span className="relative h-3.5 w-4"><span className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`}/><span className={`absolute left-0 top-[6px] h-px w-4 bg-current transition-opacity ${open ? "opacity-0" : ""}`}/><span className={`absolute bottom-0 left-0 h-px w-4 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}/></span>
        </button>
      </div>
      <div className={`overflow-hidden bg-black/95 transition-[max-height,opacity] duration-300 md:hidden ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <nav className="section-shell flex flex-col border-t border-white/10 py-4" aria-label="Mobile navigation">
          {links.map(([label,id], i) => <a key={id} href={`#${id}`} onClick={()=>setOpen(false)} className="border-b border-white/8 py-4 text-lg text-zinc-200">{String(i+1).padStart(2,"0")} <span className="ml-4">{label}</span></a>)}
        </nav>
      </div>
    </header>
  );
}
