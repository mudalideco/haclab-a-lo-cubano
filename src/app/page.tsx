import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { OurStory } from "@/components/sections/OurStory";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { FullMenu } from "@/components/sections/FullMenu";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { ChefsCorner } from "@/components/sections/ChefsCorner";
import { WhatsAppOrder } from "@/components/sections/WhatsAppOrder";
import { SpecialOffers } from "@/components/sections/SpecialOffers";
import { ReservationForm } from "@/components/sections/ReservationForm";
import { Catering } from "@/components/sections/Catering";
import { LocationHours } from "@/components/sections/LocationHours";
import { FAQ } from "@/components/sections/FAQ";
import { ContactFooter } from "@/components/sections/ContactFooter";

export default function Home() {
  return (
    <main className="flex flex-col flex-1">
      <Header />
      <Hero />
      <StatsBar />
      <OurStory />
      <SignatureDishes />
      <FullMenu />
      <Gallery />
      <Testimonials />
      <ChefsCorner />
      <WhatsAppOrder />
      <SpecialOffers />
      <ReservationForm />
      <Catering />
      <LocationHours />
      <FAQ />
      <ContactFooter />
    </main>
  );
}
