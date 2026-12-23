import { Bricolage_Grotesque, DM_Sans, Inter } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata = { metadataBase: new URL(SITE_URL), title: "Agustina Surraco | Product Designer UX/UI" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-AR" className={`${bricolage.variable} ${dmSans.variable} ${inter.variable}`}><body>{children}</body></html>;
}
