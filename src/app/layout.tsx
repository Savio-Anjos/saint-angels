import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Montserrat,
  Krona_One,
  Inter,
  Instrument_Sans,
  Roboto,
  Montaga,
} from "next/font/google";
import "./globals.css";
import "../styles/theme.css";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/autoplay";

const InstrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: "500",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const kronaOne = Krona_One({
  variable: "--font-krona-one",
  weight: "400",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

const montaga = Montaga({
  variable: "--font-montaga",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saint Angels - Desenvolvimento de Software Inovador",
  description:
    "A Saint Angels é uma empresa inovadora no desenvolvimento de software, dedicada a transformar ideias em soluções tecnológicas que impulsionam o futuro.",
  keywords: [
    "Saint Angels",
    "desenvolvimento de software",
    "inovação tecnológica",
    "soluções digitais",
    "transformação digital",
    "tecnologia personalizada",
    "alta performance",
  ],
  authors: [{ name: "Saint Angels" }],
  openGraph: {
    title: "Saint Angels - Desenvolvimento de Software Inovador",
    description:
      "Transformamos ideias em soluções tecnológicas personalizadas com criatividade, segurança e alta performance.",
    url: "https://saintangelscompany.com",
    siteName: "Saint Angels",
    images: [
      {
        url: "https://saintangelscompany.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Saint Angels - Desenvolvimento de Software",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saint Angels - Desenvolvimento de Software Inovador",
    description:
      "Conheça a Saint Angels: soluções tecnológicas personalizadas com excelência, criatividade e segurança.",
    images: ["https://saintangelscompany.com/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          ${montserrat.variable}
          ${kronaOne.variable}
          ${inter.variable}
          ${InstrumentSans.variable}
          ${roboto.variable}
          ${montaga.variable}
        `}
      >
        {children}
      </body>
    </html>
  );
}
