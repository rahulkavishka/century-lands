"use client"

import { use, useState } from "react"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/Navbar"
import { BackgroundDecor } from "@/components/BackgroundDecor"
import { Footer } from "@/components/Footer"
import { getPropertyById, getSimilarProperties } from "@/data/mockProperties"

import { PropertyGallery } from "@/components/property-detail/PropertyGallery"
import { PropertyHeader } from "@/components/property-detail/PropertyHeader"
import { PropertyFeatures } from "@/components/property-detail/PropertyFeatures"
import { PropertyActions } from "@/components/property-detail/PropertyActions"
import { PropertyDescription } from "@/components/property-detail/PropertyDescription"
import { PropertyDetailsTable } from "@/components/property-detail/PropertyDetailsTable"
import { AmenitiesGrid } from "@/components/property-detail/AmenitiesGrid"
import { LocationMap } from "@/components/property-detail/LocationMap"
import { AgentCard } from "@/components/property-detail/AgentCard"
import { BookingDialog } from "@/components/property-detail/BookingDialog"
import { SimilarProperties } from "@/components/property-detail/SimilarProperties"
import { Separator } from "@/components/ui/separator"

export default function PropertyDetailPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = use(params)
    const property = getPropertyById(Number(id))
    const [bookingOpen, setBookingOpen] = useState(false)

    if (!property) {
        notFound()
    }

    const similar = getSimilarProperties(property)

    return (
        <>
            <Navbar forceScrolled />
            <BackgroundDecor />

            <main className="pt-28 pb-16 px-4 md:px-8 lg:px-20">
                <div className="max-w-6xl mx-auto space-y-8">

                    {/* 1️⃣ Image Gallery */}
                    <PropertyGallery images={property.images} title={property.title} />

                    {/* 2️⃣ Title + Location + Price */}
                    <PropertyHeader
                        title={property.title}
                        tagline={property.tagline}
                        location={property.location}
                        address={property.address}
                        price={property.price}
                        pricePerSqft={property.pricePerSqft}
                        status={property.status}
                    />

                    {/* 3️⃣ Key Features Row */}
                    <PropertyFeatures
                        beds={property.beds}
                        baths={property.baths}
                        size={property.size}
                        landSize={property.landSize}
                        parking={property.parking}
                        yearBuilt={property.yearBuilt}
                    />

                    {/* 4️⃣ Action Buttons */}
                    <PropertyActions
                        phone={property.agent.phone}
                        whatsapp={property.agent.whatsapp}
                        onBookAppointment={() => setBookingOpen(true)}
                    />

                    <Separator className="bg-border/40" />

                    {/* 5️⃣ Description */}
                    <PropertyDescription description={property.description} />

                    <Separator className="bg-border/40" />

                    {/* 6️⃣ Property Details + 7️⃣ Amenities Side-by-side */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <PropertyDetailsTable
                            propertyType={property.propertyType}
                            listingId={property.listingId}
                            landSize={property.landSize}
                            size={property.size}
                            furnishing={property.furnishing}
                            ownership={property.ownership}
                        />
                        <AmenitiesGrid amenities={property.amenities} />
                    </div>

                    <Separator className="bg-border/40" />

                    {/* 8️⃣ Location Map */}
                    <LocationMap
                        coordinates={property.coordinates}
                        nearbyPlaces={property.nearbyPlaces}
                        address={`${property.address}, ${property.location}`}
                    />

                    {/*<Separator className="bg-border/40" />

                     9️⃣ Agent Card 
                    <AgentCard agent={property.agent} />
                    */}

                    <Separator className="bg-border/40" />

                    {/* 1️⃣1️⃣ Similar Properties */}
                    <SimilarProperties properties={similar} />
                </div>
            </main>

            {/* 🔟 Booking Dialog */}
            <BookingDialog
                open={bookingOpen}
                onOpenChange={setBookingOpen}
                propertyTitle={property.title}
                listingId={property.listingId}
            />

            <Footer />
        </>
    )
}
