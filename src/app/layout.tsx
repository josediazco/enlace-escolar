import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Enlace Escolar | Talleres Socioeducativos",
  description:
    "Talleres socioeducativos para colegios particulares pagados en Santiago. Cumplimiento normativo y mejor convivencia escolar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white font-sans text-[#1E293B]">
        {children}
      </body>
    </html>
  );
}
