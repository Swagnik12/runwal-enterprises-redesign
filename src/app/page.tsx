import { AboutIntro } from "@/components/home/about-intro";
import { ArchitecturalTransformation } from "@/components/home/architectural-transformation";
import { ClosingEnquiry } from "@/components/home/closing-enquiry";
import { FeaturedDevelopments } from "@/components/home/featured-developments";
import { Hero } from "@/components/home/hero";
import { PortfolioPreview } from "@/components/home/portfolio-preview";

export default function Home() {
  return (
    <>
      <Hero />
      <ArchitecturalTransformation />
      <AboutIntro />
      <PortfolioPreview />
      <FeaturedDevelopments />
      <ClosingEnquiry />
    </>
  );
}
