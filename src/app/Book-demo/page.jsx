import Navbar from "@/components/Navbar/Navbar";
import Bookdemo from "@/components/Bookdemo/Bookdemo";
import Footer from "@/components/Footer/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget/WhatsAppWidget";

export default function Page() {
  return (
    <>
      <Navbar />
      <Bookdemo />
      <Footer />
      <WhatsAppWidget />
    </>
  );
}