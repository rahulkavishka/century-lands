"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import { Grid } from "swiper/modules"
import "swiper/css/grid"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

import { MapPin, BedDouble, Bath, Maximize, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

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
];


export function FeaturedProperties() {
    return (
        <section className="py-16 px-6 lg:px-20 bg-transparent">

            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">

                <h2 className="
    text-4xl md:text-5xl
    font-bold
    leading-tight md:leading-snug
    bg-gradient-to-r from-third to-secondary
    bg-clip-text text-transparent
  ">
                    Featured Properties
                </h2>

                {/* Divider */}
                <div className="flex justify-center mt-3">
                    <div className="h-[3px] w-24 bg-gradient-to-r from-secondary to-accent rounded-full" />
                </div>

                <p className="text-muted-foreground mt-6 leading-relaxed text-lg">
                    Explore premium listings curated for comfort, style, and prime locations.
                </p>

            </div>


            {/* Swiper Carousel Container */}
            <div className="container mx-auto relative">

                {/* Custom Navigation Buttons */}
                <button
                    className="featured-prev absolute left-0 top-1/2 -translate-y-1/2 -ml-4 lg:-ml-12 z-20 w-12 h-12 bg-white/90 hover:bg-white backdrop-blur-md rounded-full shadow-xl flex items-center justify-center text-primary transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed hidden md:flex border border-border/50"
                    aria-label="Previous Slide"
                >
                    <ChevronLeft size={24} />
                </button>

                <button
                    className="featured-next absolute right-0 top-1/2 -translate-y-1/2 -mr-4 lg:-mr-12 z-20 w-12 h-12 bg-white/90 hover:bg-white backdrop-blur-md rounded-full shadow-xl flex items-center justify-center text-primary transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed hidden md:flex border border-border/50"
                    aria-label="Next Slide"
                >
                    <ChevronRight size={24} />
                </button>

                <Swiper
                    modules={[Navigation, Pagination, Autoplay, Grid]}
                    spaceBetween={24}
                    loop={true}
                    speed={1500}

                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}

                    pagination={{
                        clickable: true,
                        dynamicBullets: true,
                    }}

                    navigation={{
                        prevEl: ".featured-prev",
                        nextEl: ".featured-next",
                    }}

                    grid={{
                        rows: 2,
                        fill: "row", // fills row by row instead of column
                    }}

                    breakpoints={{
                        320: {
                            slidesPerView: 1,
                            grid: { rows: 2 },
                            spaceBetween: 16,
                        },
                        640: {
                            slidesPerView: 2,
                            grid: { rows: 2 },
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 3,
                            grid: { rows: 2 },
                            spaceBetween: 24,
                        },
                        1400: {
                            slidesPerView: 4,
                            grid: { rows: 2 },
                            spaceBetween: 30,
                        },
                    }}

                    className="!px-5 !-mx-5 relative !pb-20"
                    style={{
                        "--swiper-pagination-color": "hsl(var(--accent))",
                        "--swiper-pagination-bullet-inactive-color": "hsl(var(--muted-foreground))",
                        "--swiper-pagination-bullet-inactive-opacity": "0.4",
                        "--swiper-pagination-bullet-size": "10px",
                        "--swiper-pagination-bullet-horizontal-gap": "6px",
                        "--swiper-pagination-bottom": "0px",
                    } as React.CSSProperties}
                >

                    {properties.map((property) => (
                        <SwiperSlide key={property.id} className="flex h-auto">

                            <div className="group h-full flex flex-col rounded-2xl overflow-hidden bg-white border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-500">

                                <div className="relative h-60 overflow-hidden">
                                    <img
                                        src={property.image}
                                        alt={property.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80" />

                                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-white/50 shadow-sm">
                                        <span className="text-sm font-bold text-primary">{property.price}</span>
                                    </div>
                                </div>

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

                                    <div className="flex flex-wrap gap-2 py-2 border-t border-b border-border/40">
                                        <Badge variant="outline" className="flex items-center gap-1.5 px-2 py-1 border-border/60 bg-secondary/5 text-muted-foreground font-medium">
                                            <BedDouble size={14} className="text-secondary" />
                                            <span>{property.beds} Beds</span>
                                        </Badge>
                                        <Badge variant="outline" className="flex items-center gap-1.5 px-2 py-1 border-border/60 bg-secondary/5 text-muted-foreground font-medium">
                                            <Bath size={14} className="text-secondary" />
                                            <span>{property.baths} Baths</span>
                                        </Badge>
                                        <Badge variant="outline" className="flex items-center gap-1.5 px-2 py-1 border-border/60 bg-secondary/5 text-muted-foreground font-medium">
                                            <Maximize size={14} className="text-secondary" />
                                            <span>{property.size}</span>
                                        </Badge>
                                    </div>

                                    <Button className="w-full mt-auto bg-primary hover:bg-secondary text-white shadow-md hover:shadow-lg transition-all duration-300 group-hover:translate-y-0">
                                        View Details
                                    </Button>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* See All */}
            <div className="flex justify-center mt-12">
                <Link href="/properties">
                    <Button
                        variant="outline"
                        className="px-8 py-6 border-primary text-primary hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-md font-semibold"
                    >
                        <p className="text-lg">See All Properties</p>
                    </Button>
                </Link>
            </div>
        </section>
    )
}
