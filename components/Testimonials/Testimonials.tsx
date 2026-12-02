
"use client";

import { useState } from "react";
import { X, MessageSquareQuote, Maximize2 } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section
      id="testimonials"
      data-companion-section="Testimonials"
      className="relative overflow-hidden bg-[#08070d] px-5 py-20 sm:px-8 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[38rem] max-w-full -translate-x-1/2 rounded-full bg-purple-700/[0.08] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle
          number="07"
          badge="Kind words"
          title="Client Feedback"
          description="Real feedback from people I've had the pleasure of working with."
        />

        {testimonials.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((item, index) => (
              <figure
                key={`${item.name}-${index}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-white/[0.045]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(item.image)}
                  aria-label={`View feedback from ${item.name}`}
                  className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-[#111019] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <img
                    src={item.image}
                    alt={`Feedback from ${item.name}`}
                    className="h-auto max-h-[420px] min-h-[180px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />

                  <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/70 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                    <Maximize2 size={16} />
                  </span>
                </button>

                <figcaption className="flex items-center gap-3 px-3 py-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-purple-300/20 bg-purple-400/10 text-purple-200">
                    <MessageSquareQuote size={17} />
                  </span>

                  <span className="min-w-0 truncate text-sm font-medium text-white">
                    {item.name}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-3xl rounded-[1.75rem] border border-dashed border-purple-200/20 bg-white/[0.02] px-6 py-10 text-center sm:px-10 sm:py-14">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-purple-200/15 bg-purple-200/[0.06] text-purple-100">
              <MessageSquareQuote size={24} />
            </span>

            <h3 className="mt-5 text-xl font-medium tracking-tight text-white sm:text-2xl">
              Real words. Real people.
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/50">
              Genuine client feedback will appear here.
            </p>
          </div>
        )}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Client feedback image"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
            className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-purple-500/30"
          >
            <X size={22} />
          </button>

          <img
            src={selectedImage}
            alt="Enlarged client feedback"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[88vh] max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
