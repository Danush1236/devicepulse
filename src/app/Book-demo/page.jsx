"use client";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar/Navbar";
import Bookdemo from "@/components/Bookdemo/Bookdemo";


const Footer = dynamic(() => import("@/components/Footer/Footer"), {
  ssr: true, 
});

const WhatsAppWidget = dynamic(
  () => import("@/components/WhatsAppWidget/WhatsAppWidget"),
  {
    ssr: false,
  }
);

export default function Page() {
  return process.env.NODE_ENV === "development" ? (
    <MainContent />
  ) : (
    <MainContent />
  );
}

function MainContent() {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <main>
        <Bookdemo />
      </main>

      <footer>
        <Footer />
      </footer>
      <WhatsAppWidget />
    </>
  );
}