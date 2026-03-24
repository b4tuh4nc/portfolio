"use client";

import type { SiteData } from "@/lib/types";
import { useState } from "react";

type Props = {
  contact: SiteData["contact"];
};

export function ContactSection({ contact }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio: ${name || "İletişim"}`);
    const body = encodeURIComponent(
      `Gönderen: ${name}\nE-posta: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="tonal-stratification relative overflow-hidden py-32" id="contact">
      <div className="relative z-10 mx-auto max-w-7xl px-8">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-headline text-5xl font-bold tracking-tight md:text-6xl">
                {contact.title}
              </h2>
              <p className="max-w-md text-lg text-on-surface-variant">{contact.subtitle}</p>
            </div>
            <div className="space-y-6">
              <a
                href={`mailto:${contact.email}`}
                className="group flex cursor-pointer items-center gap-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high transition-all group-hover:bg-primary/20">
                  <span className="material-symbols-outlined text-primary">mail</span>
                </div>
                <div>
                  <p className="font-label text-[10px] uppercase text-on-surface-variant">
                    {contact.emailLabel}
                  </p>
                  <p className="font-headline text-lg font-bold">{contact.email}</p>
                </div>
              </a>
              <a
                href={
                  contact.github.startsWith("http")
                    ? contact.github
                    : `https://${contact.github}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="group flex cursor-pointer items-center gap-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high transition-all group-hover:bg-secondary/20">
                  <span className="material-symbols-outlined text-secondary">hub</span>
                </div>
                <div>
                  <p className="font-label text-[10px] uppercase text-on-surface-variant">
                    {contact.gitLabel}
                  </p>
                  <p className="font-headline text-lg font-bold">{contact.github}</p>
                </div>
              </a>
              <div className="group flex cursor-pointer items-center gap-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high transition-all group-hover:bg-primary-container/20">
                  <span className="material-symbols-outlined text-primary-container">
                    location_on
                  </span>
                </div>
                <div>
                  <p className="font-label text-[10px] uppercase text-on-surface-variant">
                    {contact.locationLabel}
                  </p>
                  <p className="font-headline text-lg font-bold">{contact.location}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-outline-variant/10 bg-surface p-8 shadow-2xl md:p-12">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="font-label text-[10px] uppercase text-on-surface-variant">
                    subject_id
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border-0 border-b-2 border-outline-variant/30 bg-surface-container-lowest p-4 text-on-surface transition-all focus:border-primary focus:ring-0"
                    placeholder="Your Name"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-label text-[10px] uppercase text-on-surface-variant">
                    return_address
                  </label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border-0 border-b-2 border-outline-variant/30 bg-surface-container-lowest p-4 text-on-surface transition-all focus:border-primary focus:ring-0"
                    placeholder="Email Address"
                    type="email"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-label text-[10px] uppercase text-on-surface-variant">
                  payload_message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border-0 border-b-2 border-outline-variant/30 bg-surface-container-lowest p-4 text-on-surface transition-all focus:border-primary focus:ring-0"
                  placeholder="Inquiry details..."
                  rows={5}
                />
              </div>
              <button
                type="submit"
                className="kinetic-gradient flex w-full items-center justify-center gap-3 rounded-xl py-5 font-headline font-bold uppercase tracking-widest text-on-primary transition-all hover:scale-[1.02] active:scale-95"
              >
                Transmit_Data
                <span className="material-symbols-outlined">send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 p-8 opacity-10">
        <p className="font-label text-[120px] font-black leading-none select-none">KINETIC</p>
      </div>
    </section>
  );
}
