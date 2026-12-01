import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Mail,
  MessageCircle,
  MapPin,
  Copy,
  Check,
  Calendar,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONAL_INFO, SERVICE_PACKAGES } from "@/data/portfolio-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontak & Diskusi Proyek | Chandra Apriyanto" },
      {
        name: "description",
        content:
          "Hubungi Chandra Apriyanto untuk diskusi proyek sistem web Laravel, konsultasi SPK, integrasi API, atau peluang karier software engineer. Respon cepat via WhatsApp dan Email.",
      },
      { property: "og:title", content: "Kontak & Konsultasi | Chandra Apriyanto" },
      {
        property: "og:description",
        content:
          "Formulir kontak langsung, WhatsApp, email, dan penjadwalan konsultasi teknis dengan Chandra Apriyanto.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  useReveal();
  const [copied, setCopied] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: SERVICE_PACKAGES[0]?.title || "Sistem Web Kustom (Laravel / REST API)",
    budget: "Rp 4jt - 8jt",
    message: "",
    honeypot: "",
  });

  const getBriefText = () => {
    return `Halo Chandra,\n\nNama: ${formData.name}\nEmail: ${formData.email}\nLayanan: ${formData.service}\nEstimasi Anggaran: ${formData.budget}\n\nKebutuhan:\n${formData.message}`;
  };

  const handleCopyEmail = async () => {
    if (typeof window === "undefined") return;

    if (!navigator?.clipboard?.writeText) {
      toast.error("Fitur clipboard tidak didukung pada browser Anda");
      return;
    }

    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      toast.success("Alamat email disalin ke clipboard");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Gagal menyalin email karena akses clipboard diblokir browser");
    }
  };

  const handleCopyDraft = async () => {
    if (typeof window === "undefined") return;

    if (!navigator?.clipboard?.writeText) {
      toast.error("Fitur clipboard tidak didukung pada browser Anda");
      return;
    }

    try {
      await navigator.clipboard.writeText(getBriefText());
      setCopiedDraft(true);
      toast.success("Draf pesan disalin ke clipboard");
      setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      toast.error("Gagal menyalin draf pesan");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot) {
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Lengkapi nama, email, dan kebutuhan pesan terlebih dahulu");
      return;
    }

    try {
      const mailtoSubject = encodeURIComponent(
        `[Brief Proyek] ${formData.name} - ${formData.service}`
      );
      const mailtoBody = encodeURIComponent(getBriefText());
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

      window.location.href = mailtoUrl;

      setIsSuccess(true);
      toast.success("Aplikasi email dibuka dengan draf pesan Anda");
    } catch {
      toast.error("Kendala membuka aplikasi email. Gunakan tombol WhatsApp atau salin draf");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <div className="max-w-3xl">
        <SectionHeading
          as="h1"
          badge="Saluran komunikasi"
          title="Mulai diskusi atau konsultasi sistem"
          description="Saya biasanya merespons pesan dalam waktu 24 jam. Ceritakan kebutuhan sistem Anda atau jadwalkan panggilan diskusi online."
        />
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* ── LEFT: CONTACT DETAILS & AVAILABILITY ────────────────────────────── */}
        <div className="reveal lg:col-span-5 space-y-4">
          {/* Status Card */}
          <div className="p-5 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs text-muted-ink">
              <span className="size-2 rounded-full bg-turf" />
              <span>Status ketersediaan</span>
            </div>
            <div className="font-display font-medium text-base text-paper">
              {PERSONAL_INFO.availability}
            </div>
            <p className="text-xs text-paper-muted leading-relaxed">
              Menerima proyek pengembangan website baru dan terbuka untuk proses rekrutmen posisi full-time.
            </p>
          </div>

          {/* Quick Direct Actions */}
          <div className="space-y-3">
            {/* Email Card with 1-Click Copy */}
            <div className="p-4 rounded-xl border border-paper/[0.08] bg-ink-soft flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="size-9 rounded-lg bg-ink border border-paper/[0.08] text-muted-ink grid place-items-center shrink-0">
                  <Mail className="size-4" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs text-muted-ink">Email langsung</div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-medium text-paper hover:text-ember transition-colors duration-150 truncate block"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="size-9 grid place-items-center rounded-lg border border-paper/[0.08] text-muted-ink hover:text-paper hover:bg-ink-raised transition-colors duration-150 shrink-0"
                title="Salin alamat email"
                aria-label="Salin email ke clipboard"
              >
                {copied ? <Check className="size-4 text-turf" strokeWidth={1.5} /> : <Copy className="size-4" strokeWidth={1.5} />}
              </button>
            </div>

            {/* WhatsApp Card */}
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl border border-paper/[0.08] bg-ink-soft flex items-center justify-between gap-4 hover:border-paper/[0.16] transition-colors duration-150 group"
            >
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-lg bg-ink border border-paper/[0.08] text-turf grid place-items-center shrink-0">
                  <MessageCircle className="size-4" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-mono text-xs text-muted-ink">WhatsApp chat</div>
                  <div className="text-sm font-medium text-paper group-hover:text-ember transition-colors duration-150 tabular-nums">
                    {PERSONAL_INFO.phone}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="size-4 text-muted-ink group-hover:text-paper transition-colors duration-150" strokeWidth={1.5} />
            </a>

            {/* Calendly Consultation */}
            <a
              href={PERSONAL_INFO.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl border border-paper/[0.08] bg-ink-soft flex items-center justify-between gap-4 hover:border-paper/[0.16] transition-colors duration-150 group"
            >
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-lg bg-ink border border-paper/[0.08] text-muted-ink grid place-items-center shrink-0">
                  <Calendar className="size-4" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-mono text-xs text-muted-ink">Konsultasi daring 30 menit</div>
                  <div className="text-sm font-medium text-paper group-hover:text-ember transition-colors duration-150">
                    Jadwalkan via Calendly
                  </div>
                </div>
              </div>
              <ArrowUpRight className="size-4 text-muted-ink group-hover:text-paper transition-colors duration-150" strokeWidth={1.5} />
            </a>
          </div>

          {/* Location */}
          <div className="pt-2 flex items-center gap-2 text-xs font-mono text-muted-ink">
            <MapPin className="size-4 text-muted-ink" strokeWidth={1.5} />
            <span>{PERSONAL_INFO.location}</span>
          </div>
        </div>

        {/* ── RIGHT: CONTACT FORM ─────────────────────────────────────────────── */}
        <div className="reveal reveal-delay-1 lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-2xl border border-paper/[0.08] bg-ink-soft space-y-5">
            <div className="pb-4 border-b border-paper/[0.08]">
              <h2 className="font-display font-medium text-xl text-paper">Formulir pesan &amp; brief singkat</h2>
            </div>

            {isSuccess ? (
              <div className="py-6 text-center space-y-4">
                <div className="size-12 rounded-xl bg-turf/10 text-turf grid place-items-center mx-auto border border-turf/30">
                  <Check className="size-5" strokeWidth={1.5} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-medium text-lg text-paper">Draf email disiapkan</h3>
                  <p className="text-xs sm:text-sm text-paper-muted max-w-md mx-auto leading-relaxed">
                    Aplikasi email pada perangkat Anda dibuka dengan draf pesan untuk dikirim ke{" "}
                    <span className="text-paper font-medium">{PERSONAL_INFO.email}</span>.
                  </p>
                </div>

                {/* Fallback instructions if email client didn't open */}
                <div className="p-4 rounded-xl bg-ink border border-paper/[0.08] text-left space-y-2.5 max-w-lg mx-auto">
                  <div className="flex items-center justify-between text-xs font-mono text-muted-ink">
                    <span>Aplikasi email tidak terbuka otomatis?</span>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 text-ember hover:underline font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember rounded"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="size-3.5 text-turf" strokeWidth={1.5} />
                          <span>Draf tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" strokeWidth={1.5} />
                          <span>Salin teks draf</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-paper-muted leading-relaxed">
                    Anda dapat menyalin teks draf di atas, mengirimkannya via{" "}
                    <a
                      href={PERSONAL_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ember hover:underline font-medium"
                    >
                      WhatsApp chat
                    </a>
                    , atau mengirim email manual ke{" "}
                    <span className="text-paper font-mono">{PERSONAL_INFO.email}</span>.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="h-9 px-4 rounded-lg bg-ink-raised text-xs font-medium text-paper hover:bg-ink border border-paper/[0.08] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    Tulis pesan baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block font-mono text-xs text-paper-muted">
                      Nama lengkap <span className="text-ember">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Budi Santoso"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full h-10 px-3.5 rounded-lg bg-ink border border-paper/[0.08] text-sm text-paper placeholder:text-muted-ink/60 focus:outline-none focus:border-ember focus-visible:ring-2 focus-visible:ring-ember"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block font-mono text-xs text-paper-muted">
                      Alamat email <span className="text-ember">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="budi@perusahaan.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-10 px-3.5 rounded-lg bg-ink border border-paper/[0.08] text-sm text-paper placeholder:text-muted-ink/60 focus:outline-none focus:border-ember focus-visible:ring-2 focus-visible:ring-ember"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Service Selection */}
                  <div className="space-y-1.5">
                    <label htmlFor="service" className="block font-mono text-xs text-paper-muted">
                      Layanan / topik
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full h-10 px-3.5 rounded-lg bg-ink border border-paper/[0.08] text-sm text-paper focus:outline-none focus:border-ember focus-visible:ring-2 focus-visible:ring-ember"
                    >
                      {SERVICE_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.title} className="bg-ink text-paper">
                          {pkg.title} ({pkg.startingPrice})
                        </option>
                      ))}
                      <option value="Peluang Kerja Full-time" className="bg-ink text-paper">
                        Peluang kerja full-time / rekrutmen
                      </option>
                      <option value="Konsultasi Teknis Lainnya" className="bg-ink text-paper">
                        Konsultasi teknis lainnya
                      </option>
                    </select>
                  </div>

                  {/* Budget Estimate */}
                  <div className="space-y-1.5">
                    <label htmlFor="budget" className="block font-mono text-xs text-paper-muted">
                      Estimasi anggaran
                    </label>
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full h-10 px-3.5 rounded-lg bg-ink border border-paper/[0.08] text-sm text-paper focus:outline-none focus:border-ember focus-visible:ring-2 focus-visible:ring-ember"
                    >
                      <option value="Rp 2jt - 4jt" className="bg-ink text-paper">Rp 2jt - 4jt</option>
                      <option value="Rp 4jt - 8jt" className="bg-ink text-paper">Rp 4jt - 8jt</option>
                      <option value="Rp 8jt - 15jt+" className="bg-ink text-paper">Rp 8jt - 15jt+</option>
                      <option value="Penawaran Rekrutmen" className="bg-ink text-paper">Penawaran rekrutmen full-time</option>
                    </select>
                  </div>
                </div>

                {/* Message Input */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block font-mono text-xs text-paper-muted">
                    Detail kebutuhan / ringkasan <span className="text-ember">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Jelaskan kebutuhan sistem, target jadwal, atau informasi posisi"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3.5 rounded-lg bg-ink border border-paper/[0.08] text-sm text-paper placeholder:text-muted-ink/60 focus:outline-none focus:border-ember focus-visible:ring-2 focus-visible:ring-ember resize-none"
                  />
                </div>

                <div className="flex items-center gap-2 font-mono text-xs text-muted-ink">
                  <ShieldCheck className="size-4 text-turf shrink-0" strokeWidth={1.5} />
                  <span>Informasi kontak hanya digunakan untuk keperluan komunikasi profesional.</span>
                </div>

                {/* Submit Button */}
                <div className="space-y-2 pt-1">
                  <button
                    type="submit"
                    className="w-full h-11 flex items-center justify-center gap-2 rounded-lg bg-ember text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <span>Buka di aplikasi email</span>
                    <ArrowUpRight className="size-4" strokeWidth={1.5} />
                  </button>
                  <p className="text-xs font-mono text-muted-ink text-center leading-relaxed">
                    Formulir menyiapkan draf pesan pada aplikasi email Anda sebelum dikirim.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
