import { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Download } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio-data";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Tentang", to: "/about" },
  { label: "Proyek", to: "/projects" },
  { label: "Layanan", to: "/services" },
  { label: "Pengalaman", to: "/experience" },
  { label: "Blog", to: "/blog" },
  { label: "Kontak", to: "/contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-150 ${
        scrolled
          ? "bg-ink/95 backdrop-blur-sm border-paper/[0.08]"
          : "bg-ink border-paper/[0.06]"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Flat Wordmark */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <span className="grid place-items-center size-8 rounded-lg bg-ink-soft border border-paper/[0.08] text-paper font-mono font-medium text-xs group-hover:border-paper/20 transition-colors duration-150">
            CA
          </span>
          <span className="font-display font-medium tracking-tight text-base text-paper">
            Chandra Apriyanto
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.to === "/"
                ? currentPath === "/"
                : currentPath.startsWith(link.to);

            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-1 transition-colors duration-150 ${
                  isActive
                    ? "text-paper font-medium"
                    : "text-muted-ink hover:text-paper font-normal"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-ember rounded-sm" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href={PERSONAL_INFO.cvFile}
            download="Chandra-Apriyanto-CV.pdf"
            className="inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm text-paper-muted hover:text-paper transition-colors duration-150"
            title="Unduh CV Chandra Apriyanto (PDF)"
          >
            <Download className="size-4 text-muted-ink" strokeWidth={1.5} />
            <span>CV</span>
          </a>

          <Link
            to="/contact"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-ember px-4 text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150 active:scale-[0.98]"
          >
            Diskusi proyek
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden size-9 grid place-items-center rounded-lg border border-paper/[0.08] text-paper hover:bg-ink-soft transition-colors duration-150"
          aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="size-5 text-paper" strokeWidth={1.5} />
          ) : (
            <Menu className="size-5 text-paper" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-ink border-t border-paper/[0.08] z-50 p-6 flex flex-col justify-between overflow-y-auto">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-ink-soft border border-paper/[0.08] text-xs text-paper-muted mb-4">
              <span className="size-2 rounded-full bg-turf shrink-0" />
              <span>{PERSONAL_INFO.availability}</span>
            </div>

            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === "/"
                  ? currentPath === "/"
                  : currentPath.startsWith(link.to);

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex h-10 items-center justify-between px-3 rounded-lg text-sm transition-colors duration-150 ${
                    isActive
                      ? "bg-ink-raised text-paper font-medium border border-paper/[0.08]"
                      : "text-paper-muted hover:bg-ink-soft hover:text-paper"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="size-1.5 rounded-full bg-ember" />}
                </Link>
              );
            })}
          </div>

          <div className="pt-6 border-t border-paper/[0.08] flex flex-col gap-3">
            <a
              href={PERSONAL_INFO.cvFile}
              download="Chandra-Apriyanto-CV.pdf"
              className="w-full h-10 flex items-center justify-center gap-2 rounded-lg border border-paper/[0.08] bg-ink-soft text-sm font-medium text-paper hover:bg-ink-raised transition-colors duration-150"
            >
              <Download className="size-4 text-muted-ink" strokeWidth={1.5} />
              <span>Unduh CV</span>
            </a>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full h-10 flex items-center justify-center rounded-lg bg-ember text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150"
            >
              Diskusi proyek
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
