import { Hero } from "@/components/Hero";
import { About } from "@/components/home/About";
import { ContactRows } from "@/components/home/ContactRows";
import { Faq } from "@/components/home/Faq";
import { HowToBook } from "@/components/home/HowToBook";
import { Intro } from "@/components/home/Intro";
import { TreatmentList } from "@/components/home/TreatmentList";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <TreatmentList />
      <About />
      <HowToBook />
      <Faq />
      <ContactRows />
    </>
  );
}
