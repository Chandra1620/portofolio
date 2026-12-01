import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, ArrowUpRight, MessageCircle, HelpCircle } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SERVICE_PACKAGES, WORKFLOW_STEPS, FAQS, PERSONAL_INFO } from "@/data/portfolio-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Layanan & Biaya Pengembangan | Chandra Apriyanto" },
      {
        name: "description",
        content:
          "Layanan pengembangan aplikasi web Laravel, sistem pendukung keputusan (SPK), integrasi REST API, dan aplikasi mobile Flutter oleh Chandra Apriyanto. Alur kerja transparan dan bergaransi.",
      },
      { property: "og:title", content: "Layanan & Biaya Pengembangan | Chandra Apriyanto" },
      {
        property: "og:description",
        content:
          "Solusi pengembangan sistem web kustom berbasis Laravel, implementasi algoritma SPK (SAW/AHP), slicing UI responsif, dan aplikasi mobile Flutter.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  useReveal();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <div className="max-w-3xl">
        <SectionHeading
          as="h1"
          badge="Layanan teknis"
          title="Paket pengembangan sistem &amp; kolaborasi"
          description="Pilihan layanan terstruktur untuk kebutuhan institusi, bisnis, maupun perorangan. Setiap proyek dikerjakan dengan arsitektur backend yang rapi, skema database teroptimasi, dan masa garansi perbaikan bug."
        />
      </div>

      {/* ── 4 SERVICE CARDS ─────────────────────────────────────────────────── */}
      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICE_PACKAGES.map((pkg, idx) => (
          <div
            key={pkg.id}
            className={`reveal reveal-delay-${(idx % 4) + 1} rounded-2xl border p-6 flex flex-col justify-between transition-colors duration-150 ${
              pkg.popular
                ? "border-ember/50 bg-ink-soft shadow-[inset_0_1px_0_rgba(245,158,11,0.18)]"
                : "border-paper/[0.08] bg-ink-soft hover:border-paper/[0.16]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono text-xs text-muted-ink">
                  {pkg.targetAudience}
                </span>
                {pkg.popular && (
                  <span className="font-mono text-[11px] text-ember font-medium">
                    {pkg.badge}
                  </span>
                )}
              </div>

              <h2 className="font-display font-medium text-lg text-paper mt-1">{pkg.title}</h2>
              <p className="text-xs text-paper-muted mt-2 leading-relaxed">
                {pkg.description}
              </p>

              <div className="mt-5 pt-4 border-t border-paper/[0.08]">
                <div className="font-mono text-xs text-muted-ink">
                  Mulai dari
                </div>
                <div className="font-mono font-medium text-xl text-paper mt-0.5 tabular-nums">
                  {pkg.startingPrice}
                </div>
                <div className="font-mono text-xs text-muted-ink mt-1.5 flex items-center gap-1.5 tabular-nums">
                  <Clock className="size-3.5 text-muted-ink" strokeWidth={1.5} />
                  <span>Estimasi {pkg.duration}</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-paper/[0.08]">
                <div className="font-mono text-xs font-medium text-paper mb-2.5">
                  Cakupan layanan
                </div>
                <ul className="space-y-2 text-xs text-paper-muted">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="size-4 text-turf shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-3">
              <Link
                to="/contact"
                className={`w-full h-10 flex items-center justify-center gap-1.5 rounded-lg text-xs font-medium transition-colors duration-150 ${
                  pkg.popular
                    ? "bg-ember text-ink hover:bg-ember-soft"
                    : "border border-paper/[0.08] bg-ink text-paper hover:bg-ink-raised"
                }`}
              >
                <span>Pilih paket ini</span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* ── 5-STEP WORKFLOW ─────────────────────────────────────────────────── */}
      <section className="border-t border-paper/[0.08] pt-12">
        <div className="reveal">
          <SectionHeading
            badge="Alur kerja"
            title="Tahapan kolaborasi &amp; eksekusi"
            description="Dari sesi diskusi awal hingga serah terima sistem aktif, alur kerja berjalan transparan dengan laporan berkala."
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {WORKFLOW_STEPS.map((step, idx) => (
            <div
              key={step.stepNumber}
              className={`reveal reveal-delay-${(idx % 4) + 1} p-5 rounded-xl border border-paper/[0.08] bg-ink-soft flex flex-col justify-between`}
            >
              <div>
                <div className="size-7 rounded-md bg-ink text-ember font-mono font-medium text-xs grid place-items-center mb-3 border border-paper/[0.08] tabular-nums">
                  {step.stepNumber}
                </div>
                <h3 className="font-display font-medium text-base text-paper">{step.title}</h3>
                <p className="text-xs text-paper-muted mt-2 leading-relaxed">{step.description}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-paper/[0.08] font-mono text-xs text-muted-ink">
                <span className="text-paper font-medium">Output:</span> {step.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── INTERACTIVE FAQS ────────────────────────────────────────────────── */}
      <section className="reveal border-t border-paper/[0.08] pt-12">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="font-mono text-xs text-ember font-medium flex items-center gap-1.5">
              <HelpCircle className="size-4 text-muted-ink" strokeWidth={1.5} />
              <span>Pertanyaan umum</span>
            </div>
            <h2 className="font-display font-medium text-2xl sm:text-3xl text-paper leading-snug">
              Hal yang sering ditanyakan seputar kerja sama
            </h2>
            <p className="text-paper-muted text-xs sm:text-sm leading-relaxed">
              Memiliki pertanyaan khusus di luar daftar ini? Kirimkan pertanyaan melalui WhatsApp atau formulir kontak.
            </p>
            <div className="pt-2">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-paper/[0.08] bg-ink-soft px-4 text-xs font-medium text-paper hover:bg-ink-raised transition-colors duration-150"
              >
                <MessageCircle className="size-4 text-turf" strokeWidth={1.5} />
                <span>Chat via WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible className="w-full space-y-2.5">
              {FAQS.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="rounded-xl border border-paper/[0.08] bg-ink-soft px-5 data-[state=open]:border-paper/20 transition-colors duration-150"
                >
                  <AccordionTrigger className="font-display font-medium text-sm sm:text-base text-paper py-4 hover:text-ember hover:no-underline text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs sm:text-sm text-paper-muted leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
      <section className="reveal border-t border-paper/[0.08] pt-12 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <h2 className="font-display font-medium text-2xl sm:text-3xl text-paper">
            Siap memulai proyek website atau sistem Anda
          </h2>
          <p className="text-paper-muted text-xs sm:text-sm">
            Konsultasikan kebutuhan Anda. Saya siap membantu menyusun estimasi linimasa dan proposal teknis yang sesuai.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/contact"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-ember px-5 text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150"
            >
              Ajukan proyek sekarang
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
