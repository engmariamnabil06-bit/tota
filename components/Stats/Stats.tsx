import { principles } from "@/data/stats";

export default function Stats() {
  return (
    <section id="stats" data-companion-section="Highlights" aria-label="Working principles" className="relative py-8 sm:py-12">
      <div className="mx-auto grid max-w-7xl gap-3 px-5 sm:grid-cols-3 sm:px-8">
        {principles.map(({ icon: Icon, title, description }) => (
          <article key={title} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-200/15 bg-purple-200/[0.06] text-purple-200"><Icon size={18} strokeWidth={1.6} /></div>
            <div><h3 className="text-sm font-medium text-white/90">{title}</h3><p className="mt-1.5 text-xs leading-5 text-white/45">{description}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
