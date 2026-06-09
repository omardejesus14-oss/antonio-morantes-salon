import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ContactForm from "@/components/reservas";

export default function Home() {
  return (
    <div className="bg-[#faf8ff] text-black">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Services />
        <Testimonials />
        <Pricing />
        <CTA />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
