import type { Metadata } from "next";
import "./globals.scss";

import TopBar from "../../components/site/topBar";
import Header from "../../components/site/header";
import Footer from "../../components/site/footer";
// import MobileNavigation from "../../components/site/mobileNavigation";
import { AuthProvider } from "./context/AuthContext";

import WarmupClient from "./_warmup-client";
import Prewarm from "./Prewarm";
import KeepAlive from "./keepAlive";
import WhatsAppWidget from "./WhatsAppWidget";

export const metadata: Metadata = {
  title: "Brindear Brindes",
  description: "Brindear Brindes",
};

async function fetchLightProducts() {
  try {
    const res = await fetch(
      "https://brindear-backend.onrender.com/produtos/light",
      { cache: "force-cache" }
    );

    return await res.json();
  } catch (e) {
    return [];
  }
}

export default async function RootLayout({ children, }: { children: React.ReactNode; }) {
  const productsLight = await fetchLightProducts();
  return (
    <html lang="pt-BR">
      <body>
        <Prewarm data={productsLight} />
        <KeepAlive />
        <WarmupClient />
        <AuthProvider>
          <TopBar />
          <Header />
          {children}
          <Footer />
          {/* <MobileNavigation /> */}
          <WhatsAppWidget />
        </AuthProvider>
      </body>
    </html>
  );
}