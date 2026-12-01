import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface CapabilityDomain {
  id: string;
  index: string;
  title: string;
  role: string;
  summary: string;
  stack: string[];
  implementations: {
    project: string;
    detail: string;
  }[];
  level: string;
}

const CAPABILITY_DOMAINS: CapabilityDomain[] = [
  {
    id: "backend",
    index: "01",
    title: "Backend & REST API",
    role: "Arsitektur MVC, Service-Repository & Auth",
    summary:
      "Perancangan layanan backend yang memisahkan business logic, validasi permintaan, middleware otorisasi peran (RBAC), serta keamanan webhook dan sanitasi HTML anti-XSS.",
    stack: ["Laravel 13", "PHP 8+", "RESTful API", "Eloquent ORM", "Sanitasi XSS"],
    implementations: [
      {
        project: "Cuplik.com",
        detail: "Modernisasi PHP native 7.4 ke Laravel 13, CMS 4 peran, filter bot pembaca unik.",
      },
      {
        project: "SPK UKT POLINDRA",
        detail: "Service class algoritma SAW untuk pembobotan 8 kriteria dengan validasi edge-case.",
      },
      {
        project: "SuperApps MyBTP",
        detail: "Pengembangan endpoint REST API lintas modul aplikasi Bandung Techno Park.",
      },
    ],
    level: "Keahlian utama",
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Web",
    role: "Antarmuka Reaktif & SSR Responsif",
    summary:
      "Pengembangan antarmuka web modern berbasis komponen dengan state management asinkron, sinkronisasi form kompleks, dan pemetaan tata letak responsif.",
    stack: ["React 19", "TypeScript", "TanStack Query", "Tailwind CSS 4", "Vue.js", "Vite"],
    implementations: [
      {
        project: "Buwuh.com",
        detail: "Dashboard undangan digital React 19, RSVP, manajemen langganan & media.",
      },
      {
        project: "Kehadiran Pegawai",
        detail: "Antarmuka rekapitulasi absensi dan sinkronisasi surat tugas berbasis Tailwind & JS.",
      },
    ],
    level: "Mahir produksi",
  },
  {
    id: "mobile",
    index: "03",
    title: "Mobile Multi-Platform",
    role: "Flutter, Offline Storage & Push Notification",
    summary:
      "Pembangunan aplikasi mobile Android dan iOS dengan manajemen state terstruktur, penyimpanan kredensial terenkripsi perangkat (Keystore/Keychain), serta notifikasi multi-kanal.",
    stack: ["Flutter", "Dart", "OneSignal", "Firebase Cloud Messaging", "Keystore / Keychain"],
    implementations: [
      {
        project: "SIMPEG Mobile PERUMDAM",
        detail: "Aplikasi kepegawaian internal 7 peran pengguna dengan 18 alur status pengaduan.",
      },
    ],
    level: "Mahir produksi",
  },
  {
    id: "database",
    index: "04",
    title: "Basis Data & Keamanan",
    role: "PostgreSQL, MySQL, Supabase & Pengujian E2E",
    summary:
      "Desain skema relasional yang terindeks rapi, pengelolaan mutasi atomik DB::transaction, integrasi Supabase Realtime/Storage, dan pengujian alur end-to-end.",
    stack: ["PostgreSQL", "MySQL", "Supabase", "DBeaver", "RBAC", "E2E Testing"],
    implementations: [
      {
        project: "SPP Sekolah Alam",
        detail: "Relasi mutasi tagihan MySQL dengan verifikasi transfer dan cetak kwitansi.",
      },
      {
        project: "SIMPEG Mobile",
        detail: "Integrasi Supabase Realtime & unggah dokumen bukti ke Supabase Storage.",
      },
    ],
    level: "Keahlian utama",
  },
];

export function CapabilitiesMatrix() {
  const [activeId, setActiveId] = useState<string>(CAPABILITY_DOMAINS[0]!.id);
  const active =
    CAPABILITY_DOMAINS.find((d) => d.id === activeId) ?? CAPABILITY_DOMAINS[0]!;

  return (
    <div className="rounded-2xl border border-paper/[0.08] bg-ink-soft overflow-hidden shadow-[inset_0_1px_0_rgba(238,240,245,0.06)]">
      {/* Header bar */}
      <div className="px-6 py-5 border-b border-paper/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="font-mono text-xs text-ember font-medium block mb-1">
            Kompetensi teknis
          </span>
          <h2 className="font-display font-medium text-xl sm:text-2xl text-paper">
            Arsitektur &amp; cakupan rekayasa sistem
          </h2>
        </div>
        <span className="font-mono text-xs text-muted-ink tabular-nums">
          4 domain · 8 sistem produksi
        </span>
      </div>

      {/* 2-Column Split */}
      <div className="grid lg:grid-cols-12">
        {/* Left Navigation List */}
        <div
          className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-paper/[0.08] p-3 space-y-1 bg-ink/40"
          role="tablist"
          aria-label="Domain kapabilitas teknis"
        >
          {CAPABILITY_DOMAINS.map((domain) => {
            const isSelected = domain.id === active.id;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(domain.id)}
                className={`w-full text-left px-4 py-3.5 rounded-xl transition-colors duration-150 flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                  isSelected
                    ? "bg-ink-raised text-paper border border-paper/[0.08] shadow-[inset_0_1px_0_rgba(238,240,245,0.06)]"
                    : "text-paper-muted hover:bg-ink-raised/50 hover:text-paper border border-transparent"
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums pt-0.5 ${
                    isSelected ? "text-ember font-medium" : "text-muted-ink"
                  }`}
                >
                  {domain.index}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium leading-snug">
                    {domain.title}
                  </div>
                  <div className="text-xs text-muted-ink mt-0.5 truncate">
                    {domain.role}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        <div
          className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6"
          role="tabpanel"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display font-medium text-2xl text-paper">
                  {active.title}
                </h3>
                <p className="font-mono text-xs text-ember mt-1">
                  {active.role}
                </p>
              </div>
              <span className="font-mono text-xs text-paper-muted px-2.5 py-1 rounded-md bg-ink border border-paper/[0.08]">
                {active.level}
              </span>
            </div>

            <p className="text-sm text-paper-muted leading-relaxed">
              {active.summary}
            </p>

            {/* Stack Tags */}
            <div>
              <div className="font-mono text-xs text-muted-ink mb-2">
                Teknologi terkait
              </div>
              <div className="flex flex-wrap gap-2">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-ink border border-paper/[0.08] text-paper"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Project Usage */}
            <div>
              <div className="font-mono text-xs text-muted-ink mb-2.5">
                Penerapan pada proyek nyata
              </div>
              <div className="divide-y divide-paper/[0.08] rounded-xl border border-paper/[0.08] bg-ink">
                {active.implementations.map((impl) => (
                  <div
                    key={impl.project}
                    className="px-4 py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                  >
                    <span className="font-mono text-xs font-medium text-paper sm:w-40 shrink-0">
                      {impl.project}
                    </span>
                    <span className="text-xs sm:text-sm text-paper-muted leading-relaxed">
                      {impl.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-paper/[0.08] flex items-center gap-2 text-xs font-mono text-muted-ink">
            <CheckCircle2 className="size-4 text-turf shrink-0" strokeWidth={1.5} />
            <span>Teruji di seluruh 8 proyek produksi, magang industri, dan startup</span>
          </div>
        </div>
      </div>
    </div>
  );
}
