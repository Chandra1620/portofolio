import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Instagram, Mail, MessageCircle } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-paper/[0.08] bg-ink text-paper">
      <div className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 mb-12">
          {/* Col 1: Brand & Positioning */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <span className="grid place-items-center size-8 rounded-lg bg-ink-soft border border-paper/[0.08] text-paper font-mono font-medium text-xs">
                CA
              </span>
              <span className="font-display font-medium tracking-tight text-base text-paper">
                Chandra Apriyanto
              </span>
            </Link>
            <p className="text-paper-muted text-sm leading-relaxed max-w-sm">
              Fullstack Developer &amp; Mobile Developer lulusan D4 Rekayasa Perangkat Lunak POLINDRA (IPK 3.80) dan Founder Pepra Lab. Terbiasa membangun sistem berbasis Laravel, Flutter, React, Vue.js, Supabase, dan PostgreSQL.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-muted-ink mt-1">
              <span className="size-1.5 rounded-full bg-turf" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 flex flex-col gap-2.5 text-sm">
            <span className="text-paper font-medium text-sm mb-1">Navigasi</span>
            <Link to="/" className="text-muted-ink hover:text-paper transition-colors duration-150 w-fit">
              Home
            </Link>
            <Link to="/about" className="text-muted-ink hover:text-paper transition-colors duration-150 w-fit">
              Tentang
            </Link>
            <Link to="/projects" className="text-muted-ink hover:text-paper transition-colors duration-150 w-fit">
              Proyek
            </Link>
            <Link to="/services" className="text-muted-ink hover:text-paper transition-colors duration-150 w-fit">
              Layanan
            </Link>
            <Link to="/experience" className="text-muted-ink hover:text-paper transition-colors duration-150 w-fit">
              Pengalaman
            </Link>
            <Link to="/blog" className="text-muted-ink hover:text-paper transition-colors duration-150 w-fit">
              Blog
            </Link>
            <Link to="/contact" className="text-muted-ink hover:text-paper transition-colors duration-150 w-fit">
              Kontak
            </Link>
          </div>

          {/* Col 3: Direct Contact & Social */}
          <div className="lg:col-span-4 flex flex-col gap-3 text-sm">
            <span className="text-paper font-medium text-sm mb-1">Hubungi langsung</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-2.5 text-muted-ink hover:text-paper transition-colors duration-150 w-fit"
            >
              <Mail className="size-4 text-muted-ink" strokeWidth={1.5} />
              <span className="font-mono text-xs">{PERSONAL_INFO.email}</span>
            </a>
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-muted-ink hover:text-paper transition-colors duration-150 w-fit"
            >
              <MessageCircle className="size-4 text-muted-ink" strokeWidth={1.5} />
              <span className="font-mono text-xs tabular-nums">WhatsApp · {PERSONAL_INFO.phone}</span>
              <ArrowUpRight className="size-3.5 text-muted-ink" strokeWidth={1.5} />
            </a>
            <div className="pt-2 flex items-center gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 grid place-items-center rounded-lg border border-paper/[0.08] bg-ink-soft text-muted-ink hover:text-paper hover:bg-ink-raised transition-colors duration-150"
                aria-label="GitHub"
              >
                <Github className="size-4" strokeWidth={1.5} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 grid place-items-center rounded-lg border border-paper/[0.08] bg-ink-soft text-muted-ink hover:text-paper hover:bg-ink-raised transition-colors duration-150"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-4" strokeWidth={1.5} />
              </a>
              <a
                href={PERSONAL_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 grid place-items-center rounded-lg border border-paper/[0.08] bg-ink-soft text-muted-ink hover:text-paper hover:bg-ink-raised transition-colors duration-150"
                aria-label="Instagram"
              >
                <Instagram className="size-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-paper/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted-ink tabular-nums">
          <div>
            © {currentYear} Chandra Apriyanto
          </div>
          <div>
            D4 Rekayasa Perangkat Lunak POLINDRA (IPK 3.80)
          </div>
        </div>
      </div>
    </footer>
  );
}
