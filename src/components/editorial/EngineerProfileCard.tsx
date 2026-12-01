import { PERSONAL_INFO } from "@/data/portfolio-data";

export function EngineerProfileCard() {
  const specs = [
    { label: "Pendidikan", value: "D4 RPL POLINDRA (IPK 3.80)" },
    { label: "Inisiatif", value: "Founder Pepra Lab" },
    { label: "Fokus utama", value: "Laravel · Flutter · React" },
    { label: "Lokasi", value: PERSONAL_INFO.location },
  ];

  return (
    <aside className="mx-auto w-full max-w-md rounded-2xl border border-paper/[0.08] bg-ink-soft p-4 shadow-[inset_0_1px_0_rgba(238,240,245,0.06)]">
      <div className="overflow-hidden rounded-xl border border-paper/[0.08] bg-ink">
        <img
          src={PERSONAL_INFO.portraitImage}
          alt="Foto Chandra Apriyanto"
          fetchPriority="high"
          decoding="sync"
          width={1200}
          height={1600}
          className="w-full aspect-[4/5] max-h-[380px] object-cover object-top"
        />
      </div>

      <div className="mt-4 pt-4 border-t border-paper/[0.08] space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <div className="font-display font-medium text-base text-paper">
            {PERSONAL_INFO.name}
          </div>
          <div className="font-mono text-xs text-muted-ink tabular-nums">
            2023–2026
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 pt-2 border-t border-paper/[0.06]">
          {specs.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <dt className="font-mono text-[11px] text-muted-ink">
                {item.label}
              </dt>
              <dd className="text-xs font-medium text-paper leading-snug">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </aside>
  );
}
