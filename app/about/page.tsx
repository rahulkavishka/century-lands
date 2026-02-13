import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { AboutHero } from "@/components/about/AboutHero"
import { CompanyIntro } from "@/components/about/CompanyIntro"
import { MissionVision } from "@/components/about/MissionVision"
import { WhyChooseUsSection } from "@/components/about/WhyChooseUsSection"
import { StatsSection } from "@/components/about/StatsSection"
import { ServicesSection } from "@/components/about/ServicesSection"
import { ContactInfo } from "@/components/about/ContactInfo"
import { AboutCTA } from "@/components/about/AboutCTA"
import { BackgroundDecor } from "@/components/BackgroundDecor";

export default function AboutPage() {
    return (
        <main className="min-h-screen relative z-10">
            <Navbar forceScrolled />

            <BackgroundDecor />
            <AboutHero />
            <CompanyIntro />
            <MissionVision />
            <WhyChooseUsSection />
            <StatsSection />
            <ServicesSection />
            <ContactInfo />
            <AboutCTA />

            <Footer />
        </main>
    )
}
