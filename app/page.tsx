import { Hero } from "@/components/hero/Hero";
import { Sanctuary } from "@/components/story/Sanctuary";
import { Villas } from "@/components/villas/Villas";
import { Experiences } from "@/components/experiences/Experiences";
import { Dining } from "@/components/dining/Dining";
import { Location } from "@/components/location/Location";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Sanctuary />
      <Villas />
      <Experiences />
      <Dining />
      <Location />
    </>
  );
}
