import { Hero } from "@/components/hero";
import { CallToAction, Faq, Process, Services, Solutions } from "@/components/sections";
import { Calling } from "@/components/calling";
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
      <Calling />
      <Services />
      <Process />
      <Faq />
      <CallToAction />
    </>
  );
}
