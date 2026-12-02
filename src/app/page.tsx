import { Hero } from "@/components/hero";
import { Automations, CallToAction, Faq, Process, Services, Solutions } from "@/components/sections";
import { Work } from "@/components/work";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <Hero />
      <Solutions />
      <Work />
      <Services />
      <Automations />
      <Process />
      <Faq />
      <CallToAction />
    </>
  );
}
