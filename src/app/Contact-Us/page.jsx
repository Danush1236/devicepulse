import Navbar from "@/components/Navbar/Navbar";
import Contactus from "@/components/Contactus/ContactForm";
import Footer from "@/components/Footer/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget/WhatsAppWidget";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with our team for inquiries and support.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        <Contactus />
      </main>

      <Footer />

      <WhatsAppWidget />
    </>
  );
}