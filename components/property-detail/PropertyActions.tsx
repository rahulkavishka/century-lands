"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Heart, Phone, MessageCircle, Share2 } from "lucide-react"

interface PropertyActionsProps {
    phone: string
    whatsapp: string
    onBookAppointment: () => void
}

export function PropertyActions({ phone, whatsapp, onBookAppointment }: PropertyActionsProps) {
    const [isFavorited, setIsFavorited] = useState(false)

    const handleShare = async () => {
        if (navigator.share) {
            await navigator.share({
                title: document.title,
                url: window.location.href,
            })
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    return (
        <div className="flex flex-wrap gap-3">
            {/* Primary CTA */}
            <Button
                onClick={onBookAppointment}
                className="bg-primary hover:bg-secondary text-white rounded-full px-6 h-11 text-sm font-semibold shadow-lg hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 gap-2"
            >
                <Calendar className="h-4 w-4" />
                Book Appointment
            </Button>

            {/* Favorites */}
            <Button
                variant="outline"
                onClick={() => setIsFavorited(!isFavorited)}
                className="rounded-full h-11 px-5 gap-2 border-border/60 hover:border-destructive hover:text-destructive transition-all"
            >
                <Heart className={`h-4 w-4 ${isFavorited ? "fill-destructive text-destructive" : ""}`} />
                {isFavorited ? "Saved" : "Save"}
            </Button>

            {/* Call Agent */}
            <Button
                variant="outline"
                asChild
                className="rounded-full h-11 px-5 gap-2 border-border/60 hover:border-secondary hover:text-secondary transition-all"
            >
                <a href={`tel:${phone}`}>
                    <Phone className="h-4 w-4" />
                    Call
                </a>
            </Button>

            {/* WhatsApp */}
            <Button
                variant="outline"
                asChild
                className="rounded-full h-11 px-5 gap-2 border-border/60 hover:border-green-600 hover:text-green-600 transition-all"
            >
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                </a>
            </Button>

            {/* Share */}
            <Button
                variant="outline"
                onClick={handleShare}
                className="rounded-full h-11 px-5 gap-2 border-border/60 hover:border-primary hover:text-primary transition-all"
            >
                <Share2 className="h-4 w-4" />
                Share
            </Button>
        </div>
    )
}
