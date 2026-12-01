import { Hero } from "@/components/hero";
import { Automations, CallToAction, Faq, Process, Services, Solutions, Capabilities } from "@/components/sections";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <Capabilities />
      <Work />
      <Services />
      <Automations />
      <Process />
      <Faq />
      <CallToAction />
    </>
  );
}
