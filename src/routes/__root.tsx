import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { JsonLdPerson } from "@/components/seo/JsonLdPerson";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20">
      <div className="max-w-md text-center">
        <span className="font-mono text-xs text-muted-ink mb-2 block tabular-nums">
          Error 404
        </span>
        <h1 className="text-6xl font-display font-medium text-paper tabular-nums tracking-tight">404</h1>
        <h2 className="mt-3 text-xl font-display font-medium text-paper">
          Halaman tidak ditemukan
        </h2>
        <p className="mt-2 text-sm text-paper-muted leading-relaxed">
          Halaman yang Anda cari mungkin telah dipindahkan atau tautan yang Anda tuju tidak tersedia.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-ember px-5 font-sans text-sm font-medium text-ink transition-colors hover:bg-ember-soft"
          >
            Kembali ke beranda
          </Link>
          <Link
            to="/projects"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-paper/[0.08] bg-ink-soft px-5 font-sans text-sm font-medium text-paper transition-colors hover:bg-ink-raised"
          >
            Lihat proyek
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20">
      <div className="max-w-md text-center">
        <span className="font-mono text-xs text-destructive mb-2 block">
          Kendala sistem
        </span>
        <h1 className="text-2xl font-display font-medium tracking-tight text-paper">
          Halaman gagal dimuat
        </h1>
        <p className="mt-2 text-sm text-paper-muted leading-relaxed">
          Terjadi kesalahan saat memproses permintaan. Anda dapat mencoba memuat ulang halaman.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-ember px-5 font-sans text-sm font-medium text-ink transition-colors hover:bg-ember-soft"
          >
            Coba lagi
          </button>
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-paper/[0.08] bg-ink-soft px-5 font-sans text-sm font-medium text-paper transition-colors hover:bg-ink-raised"
          >
            Ke beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Chandra Apriyanto — Fullstack Developer & Mobile Developer" },
      {
        name: "description",
        content:
          "Chandra Apriyanto — Fullstack Developer & Mobile Developer lulusan D4 Rekayasa Perangkat Lunak POLINDRA (IPK 3.80) & Founder Pepra Lab. Berpengalaman 8 proyek aplikasi web dan mobile (Laravel, Flutter, React, Vue.js, Supabase, PostgreSQL).",
      },
      { property: "og:title", content: "Chandra Apriyanto — Fullstack Developer & Mobile Developer" },
      {
        property: "og:description",
        content:
          "Website portofolio profesional Chandra Apriyanto. Studi kasus Cuplik.com, Buwuh.com, SIMPEG Mobile PERUMDAM, SPK SAW UKT POLINDRA, SuperApps MyBTP, dan catatan teknis.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth dark">
      <head>
        <HeadContent />
        <JsonLdPerson />
      </head>
      <body className="min-h-screen bg-ink text-paper font-sans antialiased selection:bg-ember selection:text-ink overflow-x-hidden">
        <SkipToContent />

        <Navbar />

        <main id="main-content">
          {children}
        </main>

        <Footer />
        <Toaster position="top-right" richColors />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
