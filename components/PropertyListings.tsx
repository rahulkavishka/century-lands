"use client"

import Image from "next/image"
import Link from "next/link"
import { BedDouble, Bath, Maximize, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const properties = [
    {
        id: 1,
        title: "Luxury Beachfront Villa",
        location: "Negombo",
        price: "$450,000",
        beds: 4,
        baths: 3,
        size: "3,200 sqft",
        image:
            "/mock/1.jpg",
    },
    {
        id: 2,
        title: "Modern City Apartment",
        location: "Colombo 07",
        price: "$220,000",
        beds: 3,
        baths: 2,
        size: "1,450 sqft",
        image:
            "/mock/2.jpg",
    },
    {
        id: 3,
        title: "Elegant Family House",
        location: "Kandy",
        price: "$310,000",
        beds: 5,
        baths: 4,
        size: "2,800 sqft",
        image:
            "/mock/3.jpg",
    },
    {
        id: 4,
        title: "Lake View Residence",
        location: "Nuwara Eliya",
        price: "$390,000",
        beds: 4,
        baths: 3,
        size: "2,500 sqft",
        image:
            "/mock/4.jpg",
    },
    {
        id: 5,
        title: "Minimalist Urban Loft",
        location: "Colombo 05",
        price: "$180,000",
        beds: 2,
        baths: 2,
        size: "1,200 sqft",
        image:
            "/mock/5.jpg",
    },
    {
        id: 6,
        title: "Tropical Garden Villa",
        location: "Bentota",
        price: "$520,000",
        beds: 5,
        baths: 4,
        size: "3,600 sqft",
        image:
            "/mock/6.jpg",
    },
    {
        id: 7,
        title: "Cozy Suburban Home",
        location: "Gampaha",
        price: "$260,000",
        beds: 3,
        baths: 2,
        size: "1,900 sqft",
        image:
            "/mock/7.jpg",
    },

    // 🔽 New Mock Data

    {
        id: 8,
        title: "Oceanfront Luxury Condo",
        location: "Mount Lavinia",
        price: "$340,000",
        beds: 3,
        baths: 2,
        size: "1,750 sqft",
        image:
            "/mock/8.jpg",
    },
    {
        id: 9,
        title: "Colonial Style Bungalow",
        location: "Galle",
        price: "$410,000",
        beds: 4,
        baths: 3,
        size: "2,900 sqft",
        image:
            "/mock/9.jpg",
    },
    {
        id: 10,
        title: "Luxury Penthouse Suite",
        location: "Colombo 03",
        price: "$680,000",
        beds: 4,
        baths: 4,
        size: "4,100 sqft",
        image:
            "/mock/10.jpg",
    },
    {
        id: 11,
        title: "Riverside Eco Villa",
        location: "Kitulgala",
        price: "$295,000",
        beds: 3,
        baths: 2,
        size: "2,200 sqft",
        image:
            "/mock/11.jpg",
    },
    {
        id: 12,
        title: "Modern Smart Home",
        location: "Colombo 08",
        price: "$370,000",
        beds: 4,
        baths: 3,
        size: "2,600 sqft",
        image:
            "/mock/12.jpg",
    },
    {
        id: 13,
        title: "Hilltop Scenic Villa",
        location: "Ella",
        price: "$480,000",
        beds: 4,
        baths: 3,
        size: "3,100 sqft",
        image:
            "/mock/13.jpg",
    },
    {
        id: 14,
        title: "Compact Studio Apartment",
        location: "Colombo 04",
        price: "$150,000",
        beds: 1,
        baths: 1,
        size: "650 sqft",
        image:
            "/mock/14.jpg",
    },
    {
        id: 15,
        title: "Luxury Marina Residence",
        location: "Port City Colombo",
        price: "$720,000",
        beds: 5,
        baths: 4,
        size: "4,500 sqft",
        image:
            "/mock/15.jpg",
    },
    {
        id: 16,
        title: "Family Friendly Duplex",
        location: "Moratuwa",
        price: "$230,000",
        beds: 3,
        baths: 2,
        size: "1,850 sqft",
        image:
            "/mock/16.jpg",
    },
    {
        id: 17,
        title: "Secluded Jungle Retreat",
        location: "Sigiriya",
        price: "$540,000",
        beds: 4,
        baths: 3,
        size: "3,400 sqft",
        image:
            "/mock/17.jpg",
    },
    {
        id: 18,
        title: "Luxury Penthouse Suite",
        location: "Colombo 03",
        price: "$680,000",
        beds: 4,
        baths: 4,
        size: "4,100 sqft",
        image:
            "/mock/18.jpg",
    }
]

export function PropertyListings() {
    return (
        <div>

            {/* Page Header */}
            <section className="pt-12 pb-4 border-b border-border/40">
                <h1 className="text-3xl md:text-4xl font-bold text-third">
                    Browse Properties
                </h1>
                <p className="text-muted-foreground text-lg mt-2">
                    Discover verified lands & homes across Sri Lanka.
                </p>
            </section>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                    Showing <span className="font-semibold text-foreground">{properties.length}</span> properties
                </p>
            </div>

            {/* Grid */}
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

                {properties.map((property) => (
                    <div
                        key={property.id}
                        className="group h-full flex flex-col rounded-2xl overflow-hidden bg-white border border-border/50 shadow-lg hover:shadow-2xl cursor-pointer transition-all duration-500"
                    >
                        {/* Image */}
                        <div className="relative h-60 overflow-hidden">
                            <Image
                                src={property.image}
                                alt={property.title}
                                fill
                                className="object-cover group-hover:scale-110 transition duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80" />

                            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-white/50 shadow-sm">
                                <span className="text-sm font-bold text-primary">{property.price}</span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 flex flex-col flex-grow space-y-4">
                            <div className="space-y-1">
                                <h3 className="text-lg font-bold text-foreground group-hover:text-secondary transition-colors line-clamp-1">
                                    {property.title}
                                </h3>
                                <div className="flex items-center text-sm text-muted-foreground gap-2">
                                    <MapPin size={14} className="text-accent" />
                                    <span className="truncate">{property.location}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2 py-2 border-t border-b border-border/40">
                                <Badge variant="outline" className="flex lg:flex-row flex-col items-center gap-1.5 px-2 py-1 border-border/60 bg-secondary/5 text-muted-foreground font-medium w-full justify-center text-[11px]">
                                    <BedDouble size={14} className="text-secondary" />
                                    <span>{property.beds} Beds</span>
                                </Badge>
                                <Badge variant="outline" className="flex lg:flex-row flex-col items-center gap-1.5 px-2 py-1 border-border/60 bg-secondary/5 text-muted-foreground font-medium w-full justify-center text-[11px]">
                                    <Bath size={14} className="text-secondary" />
                                    <span>{property.baths} Baths</span>
                                </Badge>
                                <Badge variant="outline" className="flex lg:flex-row flex-col items-center gap-1.5 px-2 py-1 border-border/60 bg-secondary/5 text-muted-foreground font-medium w-full justify-center text-[11px]">
                                    <Maximize size={14} className="text-secondary" />
                                    <span>{property.size}</span>
                                </Badge>
                            </div>

                            <Button asChild className="w-full mt-auto bg-primary hover:bg-secondary text-white shadow-md hover:shadow-lg transition-all duration-300">
                                <Link href={`/properties/${property.id}`}>View Details</Link>
                            </Button>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    )
}

