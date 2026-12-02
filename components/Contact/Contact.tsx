"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import { motion } from "framer-motion";
import { contactInfo } from "@/data/contact";
import { ArrowUpRight, Mail, Send, CheckCircle2, AlertCircle, LoaderCircle } from "lucide-react";

const recipient = "eng.mariam.nabil06@gmail.com";

type SendState = { kind: "idle" | "sending" | "success" | "error"; message: string };

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sendState, setSendState] = useState<SendState>({ kind: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendState.kind === "sending") return;
    setSendState({ kind: "sending", message: "Sending your message…" });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _subject: `Portfolio enquiry: ${subject}`,
          _replyto: email,
          _template: "table",
          _honey: "",
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result || !(result.success === "true" || result.success === true)) {
        throw new Error(result?.message || "The message could not be sent. Please try again or email me directly.");
      }
      setSendState({ kind: "success", message: "Your message has been submitted successfully. Thank you for reaching out!" });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (error) {
      setSendState({ kind: "error", message: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <section id="contact" data-companion-section="Contact" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-700/[0.09] blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-fuchsia-700/[0.07] blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle number="09" badge="Let's Connect" title="Contact Me" description="Have a project, opportunity, or idea in mind? Send me a message and let's talk." />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-5 sm:p-8">
            <div className="mb-7">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-purple-200/70"><Mail size={14} /> Direct email delivery</span>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.04em] text-white sm:text-3xl">Send me a message</h3>
              <p className="mt-2 text-sm leading-6 text-white/45">Your message will be delivered to my inbox. I can reply directly to the email address you enter.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm text-white/65">Your name
                <input name="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className="min-h-12 rounded-xl border border-white/10 bg-black/20 px-4 text-white outline-none transition placeholder:text-white/25 focus:border-purple-300/50" />
              </label>
              <label className="grid gap-2 text-sm text-white/65">Your email
                <input name="email" required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="min-h-12 rounded-xl border border-white/10 bg-black/20 px-4 text-white outline-none transition placeholder:text-white/25 focus:border-purple-300/50" />
              </label>
            </div>

            <label className="mt-5 grid gap-2 text-sm text-white/65">Subject
              <input name="subject" required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What would you like to discuss?" className="min-h-12 rounded-xl border border-white/10 bg-black/20 px-4 text-white outline-none transition placeholder:text-white/25 focus:border-purple-300/50" />
            </label>

            <label className="mt-5 grid gap-2 text-sm text-white/65">Message
              <textarea name="message" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message here..." className="resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-purple-300/50" />
            </label>
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" />

            <button type="submit" disabled={sendState.kind === "sending"} className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-purple-200 px-6 text-sm font-semibold text-[#17111f] transition hover:-translate-y-0.5 hover:bg-white disabled:cursor-wait disabled:opacity-65">
              {sendState.kind === "sending" ? <LoaderCircle size={15} className="animate-spin" /> : <Send size={15} />}
              {sendState.kind === "sending" ? "Sending…" : "Send message"}
            </button>
            {sendState.message && (
              <p role="status" aria-live="polite" className={`mt-4 flex items-start gap-2 text-sm leading-6 ${sendState.kind === "success" ? "text-emerald-300" : sendState.kind === "error" ? "text-rose-300" : "text-white/55"}`}>
                {sendState.kind === "success" ? <CheckCircle2 size={17} className="mt-0.5 shrink-0" /> : sendState.kind === "error" ? <AlertCircle size={17} className="mt-0.5 shrink-0" /> : null}
                {sendState.message}
              </p>
            )}
          </motion.form>

          <div className="flex flex-col gap-4">
            <div className="rounded-[1.75rem] border border-purple-200/15 bg-gradient-to-br from-purple-300/[0.09] to-white/[0.02] p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.22em] text-purple-200/70">Elsewhere online</span>
              <h3 className="mt-4 text-2xl font-medium tracking-[-0.04em] text-white">Find me around the web.</h3>
              <p className="mt-3 text-sm leading-7 text-white/50">You can also reach me directly or explore my professional profiles and work.</p>
            </div>
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.a key={item.title} href={item.link} target={item.title === "Email" ? undefined : "_blank"} rel={item.title === "Email" ? undefined : "noopener noreferrer"} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.07 }} className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:-translate-y-0.5 hover:border-purple-200/25 hover:bg-white/[0.045]">
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-200/10 bg-purple-200/[0.06] text-purple-200"><Icon size={20} /></span>
                    <span className="min-w-0"><span className="block text-sm font-medium text-white">{item.title}</span><span className="mt-1 block truncate text-xs text-white/45">{item.value}</span></span>
                  </span>
                  <ArrowUpRight size={17} className="shrink-0 text-white/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple-200" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
