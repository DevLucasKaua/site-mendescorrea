import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/motion/Preloader";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Preloader />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
