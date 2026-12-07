import { AboutIntro } from "@/components/home/about-intro";
import { ArchitecturalTransformation } from "@/components/home/architectural-transformation";
import { Hero } from "@/components/home/hero";
import { PortfolioPreview } from "@/components/home/portfolio-preview";

export default function Home() {
  return (
    <>
      <Hero />
      <ArchitecturalTransformation />
      <AboutIntro />
      <PortfolioPreview />
    </>
  );
}
