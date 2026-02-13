import { Navbar } from "@/components/Navbar"
import PropertiesFilterSidebar from "@/components/PropertiesFilterSidebar"
import { BackgroundDecor } from "@/components/BackgroundDecor";
import { Footer } from "@/components/Footer"
import { PropertyListings } from "@/components/PropertyListings"

export default function PropertiesPage() {
    return (
        <>
            <Navbar forceScrolled />
            <BackgroundDecor />

            {/* Layout */}
            <section className="px-6 lg:px-20 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">

                    {/* Sidebar */}
                    <PropertiesFilterSidebar />

                    {/* Listings */}
                    <PropertyListings />

                </div>
            </section>

            <Footer />
        </>
    )
}
