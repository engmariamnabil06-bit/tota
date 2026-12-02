/* eslint-disable @next/next/no-img-element */
import { MessageSquareQuote, Quote } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials" data-companion-section="Testimonials" className="relative overflow-hidden bg-[#08070d] px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-80 w-[38rem] max-w-full -translate-x-1/2 rounded-full bg-purple-700/[0.08] blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle number="07" badge="Kind words" title="Client Feedback" description="Trust is built through the experience and the people behind it. Here is where genuine feedback will live." />
        {testimonials.length ? (
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((item, index) => (
              <figure key={`${item.name}-${index}`} className="flex h-full flex-col rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-6 sm:p-7">
                <div className="flex items-center justify-between text-purple-200/75"><Quote size={23} /><span className="text-[10px] uppercase tracking-[0.16em] text-white/30">Client feedback</span></div>
                <blockquote className="mt-6 flex-1 text-sm leading-7 text-white/70">“{item.quote}”</blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                  {item.avatar ? <img src={item.avatar} alt="" className="h-10 w-10 rounded-full object-cover" /> : <span className="grid h-10 w-10 place-items-center rounded-full border border-purple-200/15 bg-purple-200/[0.07] text-sm font-semibold text-purple-100">{item.name.slice(0, 1)}</span>}
                  <span className="min-w-0"><span className="block truncate text-sm font-medium text-white">{item.name}</span><span className="mt-0.5 block truncate text-xs text-white/40">{item.role}{item.company ? ` · ${item.company}` : ""}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-3xl rounded-[1.75rem] border border-dashed border-purple-200/20 bg-white/[0.02] px-6 py-10 text-center sm:px-10 sm:py-14">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-purple-200/15 bg-purple-200/[0.06] text-purple-100"><MessageSquareQuote size={24} strokeWidth={1.5} /></span>
            <h3 className="mt-5 text-xl font-medium tracking-tight text-white sm:text-2xl">Real words. Real people.</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/50">Client feedback will appear here once you add approved testimonials. No sample or invented reviews are shown.</p>
          </div>
        )}
      </div>
    </section>
  );
}
