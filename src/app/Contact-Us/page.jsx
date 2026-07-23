import Navbar from "@/components/Navbar/Navbar";
import Contactus from "@/components/Contactus/ContactForm";
import Footer from "@/components/Footer/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget/WhatsAppWidget";

export default function Page() {
  return (
    <>
      <Navbar />
      <Contactus />
      <Footer />  
      <WhatsAppWidget />
    </>
  );
}