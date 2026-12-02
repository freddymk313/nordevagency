import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import { Comparison } from "@/components/Comparison";
import TheProblem from "@/components/TheProblem";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Guarantee from "@/components/Guarantee";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import Faq from "@/components/Faq";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { WhatsappBtn } from "@/components/WhatsappBtn";

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Comparison />
        <Portfolio />
        <TheProblem />
        <Services />
        <Pricing />
        <Guarantee />
        <Process />
        <Testimonials />
        <Founder />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsappBtn />
    </>
  );
}
