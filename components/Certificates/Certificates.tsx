"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, ExternalLink, ImagePlus, X } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

export type CertificateImage = { title: string; image: string };
type CertificatesProps = { items: CertificateImage[] };

export default function Certificates({ items }: CertificatesProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeCertificate = activeIndex === null ? null : items[activeIndex];

  const closeViewer = useCallback(() => setActiveIndex(null), []);
  const showPrevious = useCallback(() => {
    setActiveIndex((current) => current === null || items.length === 0 ? current : (current - 1 + items.length) % items.length);
  }, [items.length]);
  const showNext = useCallback(() => {
    setActiveIndex((current) => current === null || items.length === 0 ? current : (current + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") { event.preventDefault(); showPrevious(); }
      if (event.key === "ArrowRight") { event.preventDefault(); showNext(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeViewer, showNext, showPrevious]);

  return (
    <section id="certificates" data-companion-section="Certificates" className="relative isolate overflow-hidden bg-[#08070d] py-20 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-96 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-purple-700/[0.09] blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle number="05" badge="Learning milestones" title="Certificates" description="A growing collection of courses, training, and milestones. Select any certificate to view it in detail and navigate through the gallery." />
        {items.length > 0 ? (
          <>
            <div className="certificates-marquee" aria-label="Certificates gallery. The moving strip pauses when hovered or focused.">
              <div className="certificates-track">
                {[...items, ...items].map((certificate, index) => {
                  const duplicate = index >= items.length;
                  const originalIndex = index % items.length;
                  return (
                    <article className="certificate-slide" key={`${certificate.image}-${index}`} aria-hidden={duplicate || undefined}>
                      <button type="button" onClick={() => setActiveIndex(originalIndex)} className="certificate-slide__image w-full text-left" aria-label={`Open certificate: ${certificate.title}`} tabIndex={duplicate ? -1 : undefined}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}<img src={certificate.image} alt={certificate.title} loading="lazy" />
                        <span className="certificate-slide__open"><ExternalLink size={15} /></span>
                      </button>
                      <div className="certificate-slide__details"><div className="mb-2 flex items-center gap-2 text-purple-200/70"><Award size={15} /><span className="text-[10px] uppercase tracking-[0.18em]">Certificate</span></div><h3 className="line-clamp-2 text-base font-medium text-white sm:text-lg">{certificate.title}</h3></div>
                    </article>
                  );
                })}
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-white/35">Select a certificate to enlarge it. Use the arrows or keyboard ← → to browse the rest.</p>
          </>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="mx-auto max-w-3xl rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-6 text-center sm:rounded-[2rem] sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-200/15 bg-purple-300/[0.07] text-purple-100 sm:h-16 sm:w-16"><ImagePlus size={25} strokeWidth={1.4} /></div>
            <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.22em] text-purple-200/65 sm:mt-6 sm:text-xs">Your milestones, beautifully presented</p>
            <h3 className="mt-3 text-xl font-medium tracking-tight text-white sm:text-3xl">Drop in a certificate. It appears here.</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/55">Add PNG, JPG, JPEG, or WebP images to <code className="break-words text-purple-200">public/certificates</code>. Their file names become the displayed titles automatically.</p>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            className="certificate-viewer"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) closeViewer(); }}
            onTouchStart={(event) => { if (event.target === event.currentTarget) closeViewer(); }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Certificate viewer: ${activeCertificate.title}`}
              className="certificate-viewer__dialog"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onMouseDown={(event) => event.stopPropagation()}
              onTouchStart={(event) => event.stopPropagation()}
            >
              <div className="certificate-viewer__topbar">
                <div className="min-w-0"><p className="text-[10px] uppercase tracking-[0.2em] text-purple-200/65">Certificate</p><h3 className="mt-1 truncate text-sm font-medium text-white sm:text-base">{activeCertificate.title}</h3></div>
                <button type="button" onClick={closeViewer} className="certificate-viewer__close" aria-label="Close certificate viewer"><X size={20} /></button>
              </div>

              <div className="certificate-viewer__stage">
                <button type="button" onClick={showPrevious} className="certificate-viewer__arrow certificate-viewer__arrow--left" aria-label="Previous certificate"><ChevronLeft size={25} /></button>
                {/* eslint-disable-next-line @next/next/no-img-element */}<img src={activeCertificate.image} alt={activeCertificate.title} className="certificate-viewer__image" />
                <button type="button" onClick={showNext} className="certificate-viewer__arrow certificate-viewer__arrow--right" aria-label="Next certificate"><ChevronRight size={25} /></button>
              </div>

              <div className="certificate-viewer__footer">
                <span>{(activeIndex ?? 0) + 1} / {items.length}</span>
                <span className="hidden sm:inline">Use ← and → to navigate · Esc to close</span>
                <a href={activeCertificate.image} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-purple-100">Open original <ExternalLink size={13} /></a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
