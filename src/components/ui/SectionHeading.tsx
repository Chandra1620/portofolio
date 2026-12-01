interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export function SectionHeading({
  badge,
  title,
  description,
  align = "left",
  as = "h2",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const HeadingTag = as;

  return (
    <div className={`mb-8 md:mb-10 ${isCentered ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}`}>
      {badge && (
        <span className="text-xs font-mono text-ember font-medium mb-2 block">
          {badge}
        </span>
      )}

      <HeadingTag
        className={`font-display font-medium text-paper tracking-tight leading-[1.15] ${
          as === "h1" ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {title}
      </HeadingTag>

      {description && (
        <p className="mt-3 text-sm sm:text-base text-paper-muted leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
