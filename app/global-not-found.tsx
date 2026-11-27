import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "404 | Engager Hacker",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="fr" className={inter.variable}>
      <body>
        <div className="page-head">
          <div className="container-page">
            <span className="eyebrow">Erreur 404 · Error 404</span>
            <h1>Cette page n’existe pas / This page does not exist</h1>
            <p className="lead">
              Le lien demandé ne mène à aucune page de ce site. The requested link
              does not lead to any page on this site.
            </p>
            <div className="actions mt-3">
              <Link href="/fr" className="btn btn-primary">
                Version française
              </Link>
              <Link href="/en" className="btn btn-outline">
                English version
              </Link>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
