import { MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface PropertyHeaderProps {
    title: string
    tagline: string
    location: string
    address: string
    price: string
    pricePerSqft: string
    status: "For Sale" | "For Rent" | "Sold"
}

export function PropertyHeader({
    title,
    tagline,
    location,
    address,
    price,
    pricePerSqft,
    status,
}: PropertyHeaderProps) {
    return (
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            {/* Left — Title & Location */}
            <div className="space-y-2">
                <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                        {title}
                    </h1>
                    <Badge
                        className={cn(
                            "text-xs font-semibold px-3 py-1 rounded-full border-none",
                            status === "For Sale" && "bg-secondary/15 text-secondary",
                            status === "For Rent" && "bg-blue-500/15 text-blue-600",
                            status === "Sold" && "bg-destructive/15 text-destructive"
                        )}
                    >
                        {status}
                    </Badge>
                </div>

                <p className="text-muted-foreground text-sm">{tagline}</p>

                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <MapPin className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-sm">{address}, {location}</span>
                </div>
            </div>

            {/* Right — Price */}
            <div className="text-left md:text-right shrink-0">
                <p className="text-2xl md:text-3xl font-bold text-primary">{price}</p>
                <p className="text-sm text-muted-foreground mt-1">{pricePerSqft} / sqft</p>
            </div>
        </div>
    )
}
