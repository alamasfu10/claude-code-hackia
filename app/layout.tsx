import type { Metadata, Viewport } from "next";
import { Montserrat, Work_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* EBIS slides use Arial and a custom geometric wordmark. Montserrat (display /
   geometric) and Work Sans (body) are the nearest free matches; JetBrains Mono
   is used for code / mono specimens. Same substitution noted in the design. */
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-worksans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "HackIA Madrid — Construye con IA en 24 horas";
const description =
  "El hackathon presencial de IA en Madrid. Viernes 25 de septiembre de 2026, IFEMA. Gratis, plazas limitadas a 60. Reserva tu plaza.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "es_ES",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#01415B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`no-js ${montserrat.variable} ${workSans.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        {/* Flip `no-js` before paint so reveal targets never flash hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.remove('no-js');",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
