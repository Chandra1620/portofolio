import { useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { GRADUATION_DOCUMENTATION } from "@/data/portfolio-data";

export function GraduationShowcase() {
  const [activeId, setActiveId] = useState(GRADUATION_DOCUMENTATION.photos[0]!.id);
  const activePhoto =
    GRADUATION_DOCUMENTATION.photos.find((p) => p.id === activeId) ??
    GRADUATION_DOCUMENTATION.photos[0]!;

  return (
    <div className="rounded-2xl border border-paper/[0.08] bg-ink-soft overflow-hidden shadow-[inset_0_1px_0_rgba(238,240,245,0.06)]">
      {/* Minimalist Event Metadata Header */}
      <div className="px-6 py-5 border-b border-paper/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-mono text-xs text-ember font-medium">
            {GRADUATION_DOCUMENTATION.event}
          </div>
          <h3 className="font-display font-medium text-xl sm:text-2xl text-paper">
            Dokumentasi Kelulusan · {GRADUATION_DOCUMENTATION.institution}
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 font-mono text-xs text-paper-muted tabular-nums">
          <div className="flex items-center gap-2">
            <Calendar className="size-3.5 text-muted-ink shrink-0" strokeWidth={1.5} />
            <span>{GRADUATION_DOCUMENTATION.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="size-3.5 text-muted-ink shrink-0" strokeWidth={1.5} />
            <span>{GRADUATION_DOCUMENTATION.venue}</span>
          </div>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid lg:grid-cols-12">
        {/* Left: Featured Photograph Viewer */}
        <div className="lg:col-span-7 p-4 sm:p-6 bg-ink/40 border-b lg:border-b-0 lg:border-r border-paper/[0.08] flex flex-col justify-between gap-4">
          <div className="relative overflow-hidden rounded-xl border border-paper/[0.08] bg-ink flex items-center justify-center aspect-[4/3]">
            <img
              key={activePhoto.id}
              src={activePhoto.src}
              alt={activePhoto.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              loading="lazy"
              decoding="async"
              className="size-full object-contain bg-ink"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1">
            <div>
              <div className="font-mono text-xs text-ember tabular-nums">
                {activePhoto.index} / 04 · {activePhoto.locationTag}
              </div>
              <div className="font-display font-medium text-base text-paper mt-0.5">
                {activePhoto.title}
              </div>
              <p className="text-xs sm:text-sm text-paper-muted mt-1 leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Moment Selector & Verified Event Record */}
        <div className="lg:col-span-5 p-4 sm:p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="font-mono text-xs text-muted-ink">
              Pilih momen dokumentasi
            </div>

            <div className="grid grid-cols-1 gap-2.5" role="tablist" aria-label="Galeri foto wisuda">
              {GRADUATION_DOCUMENTATION.photos.map((photo) => {
                const isSelected = photo.id === activePhoto.id;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(photo.id)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-colors duration-150 flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                      isSelected
                        ? "bg-ink-raised border-paper/[0.16] text-paper shadow-[inset_0_1px_0_rgba(238,240,245,0.06)]"
                        : "bg-ink/60 border-paper/[0.06] text-paper-muted hover:bg-ink-raised/50 hover:text-paper"
                    }`}
                  >
                    <div className="size-14 rounded-lg overflow-hidden border border-paper/[0.08] bg-ink shrink-0">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            isSelected ? "text-ember font-medium" : "text-muted-ink"
                          }`}
                        >
                          {photo.index}
                        </span>
                        <span className="font-mono text-[11px] text-muted-ink truncate">
                          {photo.locationTag}
                        </span>
                      </div>
                      <div className="text-sm font-medium leading-snug mt-0.5 truncate">
                        {photo.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minimalist Venue & Academic Record Footer */}
          <dl className="pt-4 border-t border-paper/[0.08] space-y-2.5 text-xs">
            <div className="flex flex-col gap-0.5">
              <dt className="font-mono text-muted-ink">Program &amp; Kualifikasi</dt>
              <dd className="text-paper font-medium tabular-nums">
                {GRADUATION_DOCUMENTATION.program}
              </dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="font-mono text-muted-ink">Lokasi Penyelenggaraan</dt>
              <dd className="text-paper-muted leading-relaxed">
                {GRADUATION_DOCUMENTATION.venue} — {GRADUATION_DOCUMENTATION.address}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
