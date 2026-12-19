import { Hero } from "./Hero";
import { HorizontalShowcase } from "./HorizontalShowcase";
import { ServicesList } from "./ServicesList";
import { HomeOutro } from "./HomeOutro";

export function HomePage() {
  return (
    <>
      <Hero />
      <HorizontalShowcase />
      <ServicesList />
      <HomeOutro />
    </>
  );
}
