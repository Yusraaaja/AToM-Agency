"use client";

import { useEffect, useState, type FormEvent } from "react";
import { siteConfig, whatsappConfigured } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { AbstractShapes } from "@/components/AbstractShapes";
import { EditorialTitle } from "@/components/EditorialTitle";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ArrowUpRightIcon, InstagramIcon, MessageIcon } from "@/components/icons";

interface FormErrors {
  name?: string;
  contact?: string;
  problem?: string;
}

const inputClass =
  "w-full rounded-lg border border-line bg-ink px-3.5 py-3 text-sm text-copy placeholder:text-paper/30 focus:border-accent focus:outline-none";
const labelClass = "mb-2 block text-sm font-medium text-copy";

export function Contact() {
  const { contactSection, consultation, businessNeeds, contact: contactInfo } = siteConfig;
  const instagramUrl = contactInfo.instagram
    ? `https://instagram.com/${contactInfo.instagram.replace(/^@/, "")}`
    : "";
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [contact, setContact] = useState("");
  const [need, setNeed] = useState<string>(consultation.needOptions[0]);
  const [problem, setProblem] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("need");
    if (!requested) return;
    const match = businessNeeds.items.find((item) => item.id === requested);
    if (match) setNeed(match.label);
  }, [businessNeeds.items]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (honeypot.trim() !== "") return;

    const digits = contact.replace(/\D/g, "");
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim());
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) nextErrors.name = "Nama minimal 2 karakter.";
    if (!isEmail && (digits.length < 8 || digits.length > 16)) {
      nextErrors.contact = "Isi email yang valid atau nomor WhatsApp 8–16 digit.";
    }
    if (problem.trim().length < 10) {
      nextErrors.problem = "Ceritakan masalah bisnis minimal 10 karakter.";
    }

    setErrors(nextErrors);
    setFormError("");
    setPreparedUrl("");
    if (Object.keys(nextErrors).length > 0) return;

    const text = [
      "Halo SOLVORA, saya ingin mengajukan konsultasi bisnis.",
      `Nama: ${name.trim()}`,
      businessName.trim() ? `Nama bisnis: ${businessName.trim()}` : "",
      `Kontak: ${contact.trim()}`,
      `Jenis kebutuhan: ${need}`,
      "",
      "Masalah bisnis:",
      problem.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    const url = buildWhatsAppUrl(text);
    setPreparedUrl(url);
    trackEvent("consultation_form_submit", { need });

    try {
      const opened = window.open(url, "_blank", "noopener,noreferrer");
      if (!opened) setFormError("WhatsApp tidak terbuka otomatis. Gunakan tautan di bawah untuk melanjutkan.");
    } catch {
      setFormError("WhatsApp tidak dapat dibuka otomatis. Gunakan tautan di bawah untuk melanjutkan.");
    }
  }

  return (
    <section
      id="kontak"
      className="relative scroll-mt-24 overflow-hidden border-t border-line/70 bg-ink-soft py-24 sm:py-28 lg:py-32"
    >
      <AbstractShapes variant="cta" />
      <div className="container-page relative z-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {contactSection.eyebrow}
            </p>
            <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.05em] text-copy sm:text-5xl lg:text-[3.4rem]">
              <EditorialTitle title={contactSection.title} accent={contactSection.titleAccent} />
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/60">
              {contactSection.description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppLink
                message={contactSection.whatsappMessage}
                context="final_cta"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-bold text-ink transition-colors hover:bg-paper"
              >
                <MessageIcon className="h-4 w-4" />
                {contactSection.whatsappCta}
                <ArrowUpRightIcon className="h-4 w-4" />
              </WhatsAppLink>
              <a
                href="#form-konsultasi"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/25 px-6 py-4 text-sm font-bold text-copy transition-colors hover:border-accent hover:text-accent"
              >
                {contactSection.secondaryCta}
              </a>
            </div>

            {instagramUrl ? (
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-paper/60 transition-colors hover:text-accent"
                >
                  <InstagramIcon className="h-4 w-4" />@{contactInfo.instagram}
                </a>
              </div>
            ) : null}

            {!whatsappConfigured ? (
              <p className="mt-6 max-w-md font-mono text-[10px] leading-relaxed text-paper/60">
                Nomor WhatsApp resmi belum dikonfigurasi. Tombol akan membuka pilih kontak dengan pesan yang sudah disiapkan.
              </p>
            ) : null}
          </div>

          <form
            id="form-konsultasi"
            onSubmit={handleSubmit}
            noValidate
            className="scroll-mt-24 rounded-2xl border border-line bg-ink/80 p-6 sm:p-8"
          >
            <h3 className="font-display text-2xl font-bold tracking-tight text-copy">
              {contactSection.formTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-paper/55">
              {contactSection.formDescription}
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label htmlFor="contact-name" className={labelClass}>Nama *</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  placeholder="Nama Anda"
                  className={inputClass}
                />
                {errors.name ? <p id="contact-name-error" className="mt-1.5 text-xs text-accent">{errors.name}</p> : null}
              </div>

              <div>
                <label htmlFor="contact-business" className={labelClass}>Nama bisnis</label>
                <input
                  id="contact-business"
                  name="businessName"
                  type="text"
                  value={businessName}
                  onChange={(event) => setBusinessName(event.target.value)}
                  placeholder="Opsional"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-contact" className={labelClass}>Email atau WhatsApp *</label>
                <input
                  id="contact-contact"
                  name="contact"
                  type="text"
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? "contact-contact-error" : undefined}
                  placeholder="email@bisnis.com atau 08xxxxxxxxxx"
                  className={inputClass}
                />
                {errors.contact ? <p id="contact-contact-error" className="mt-1.5 text-xs text-accent">{errors.contact}</p> : null}
              </div>

              <div>
                <label htmlFor="contact-need" className={labelClass}>Jenis kebutuhan</label>
                <select
                  id="contact-need"
                  name="need"
                  value={need}
                  onChange={(event) => setNeed(event.target.value)}
                  className={inputClass}
                >
                  {consultation.needOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-paper/45">{consultation.note}</p>
              </div>

              <div>
                <label htmlFor="contact-problem" className={labelClass}>Deskripsi singkat masalah bisnis *</label>
                <textarea
                  id="contact-problem"
                  name="problem"
                  rows={4}
                  value={problem}
                  onChange={(event) => setProblem(event.target.value)}
                  aria-invalid={Boolean(errors.problem)}
                  aria-describedby={errors.problem ? "contact-problem-error" : undefined}
                  placeholder="Ceritakan kondisi bisnis Anda saat ini"
                  className={inputClass}
                />
                {errors.problem ? <p id="contact-problem-error" className="mt-1.5 text-xs text-accent">{errors.problem}</p> : null}
              </div>
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
            >
              {contactSection.submitLabel}
              <ArrowUpRightIcon className="h-4 w-4" />
            </button>

            {formError ? (
              <p role="alert" className="mt-4 rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-3 text-xs text-copy">
                {formError}
              </p>
            ) : null}

            {preparedUrl ? (
              <p className="mt-4 rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-3 text-xs leading-relaxed text-copy/90">
                Pesan sudah disiapkan. Jika jendela WhatsApp tidak terbuka,{" "}
                <a href={preparedUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-accent underline">
                  buka tautan ini
                </a>
                . Isi form tidak dikirim atau disimpan oleh website.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
