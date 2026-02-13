import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsStrip } from "@/components/StatsStrip";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BackgroundDecor } from "@/components/BackgroundDecor";

export default function Home() {

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Properties", href: "/properties" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ]


  return (
    <main className="min-h-screen flex flex-col relative">
      <BackgroundDecor />

      <Navbar />


      <Hero />


      <ScrollReveal delay={0.1}>
        <StatsStrip />
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <FeaturedProperties />
      </ScrollReveal>

      <ScrollReveal delay={0.3}>
        <WhyChooseUs />
      </ScrollReveal>

      <ScrollReveal delay={0.4}>
        <Testimonials />
      </ScrollReveal>

      <ScrollReveal delay={0.5}>
        <CallToAction />
      </ScrollReveal>

      <Footer />

    </main>
  );
}
