import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { metadataBase: new URL("https://msproductstudio.com"), title: "MS Product Studio", description: "Estúdio independente de Matheus Silva. Projetos de engenharia de software para web, Android e iOS.", robots: {index: true, follow: true}, verification: {google: "f2-N9x9MEU10H_apqkwA_uCdK3nl2OT0zzzgNqM-ADE"}, other: { "facebook-domain-verification": "bpem7a1revp0ftj1do63hv6ywamuy9" } };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return children; }
