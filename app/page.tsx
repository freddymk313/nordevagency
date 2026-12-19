import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import { WhatsappBtn } from "@/components/WhatsappBtn";
import Pricing from "@/components/Pricing";
import TrustedBy from "@/components/TrustedBy";
import { Comparison } from "@/components/Comparison";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Metrics from "@/components/Metrics";
import Faq from "@/components/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Comparison />
      <Services />
      <Process />
      <Portfolio />
      {/* À réactiver avec de vrais témoignages de clients */}
      {/* <Testimonials /> */}
      <Metrics />
      <Pricing />
      <Faq />
      <FinalCTA />
      <WhatsappBtn />
    </>
  );
}
