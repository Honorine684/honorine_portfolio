import { Inter, Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";
// 1. IMPORTER LE PROVIDER
import { LanguageProvider } from "@/context/LanguageContext";
import { Analytics } from "@vercel/analytics/next"
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-orbitron" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-mono" });

export const metadata = {
  metadataBase: new URL('https://honorine-portfolio.vercel.app/'), // Remplace par ton URL Vercel finale
  title: {
    default: "Honorine GABIAM | Développeuse mobile Flutter | Full-stack",
    template: "%s | Honorine GABIAM"
  },

  description: "Honorine GABIAM, développeuse mobile Flutter et full-stack, disponible en freelance et en télétravail. Application publiée sur l'App Store et Google Play, une dizaine de plateformes web et mobile livrées.",
  keywords: ["Développeuse mobile", "Flutter", "Dart", "Riverpod", "Full-stack", "Freelance", "Télétravail", "Next.js", "NestJS", "Laravel", "Bénin"],
  authors: [{ name: "Honorine GABIAM" }],
  creator: "Honorine GABIAM",
    icons: {
    icon: '/favi.png', 
    apple: '/favi.png',
    shortcut: '/favi.png',
  },
  openGraph: {
    title: "Honorine GABIAM | Développeuse mobile Flutter | Full-stack",
    description: "Application Flutter publiée sur l'App Store et Google Play, une dizaine de plateformes web et mobile livrées. Disponible en freelance et en télétravail.",

    url: 'https://honorine-portfolio.vercel.app/',
    siteName: 'Honorine GABIAM Portfolio',
    images: [
      {
        url: '/og-flutter-2026.png', // Changer le nom du fichier à chaque nouvelle image : LinkedIn garde l'ancienne en cache selon l'URL
        width: 1200,
        height: 630,
        alt: 'Aperçu du portfolio de Honorine Gabiam',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`no-js ${inter.variable} ${orbitron.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marque la page quand le JS est actif : les animations d'apparition ne masquent le contenu que dans ce cas */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.replace('no-js','js')" }} />
      </head>
      <body>
        <LanguageProvider>
          {children}
          <Analytics/>
        </LanguageProvider>
      </body>
    </html>
  );
}