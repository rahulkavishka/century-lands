"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { mockUser } from "@/data/mockUser" // use user avatar
import { properties as mockProperties } from "@/data/mockProperties" // verify properties
import { MessageSquare, Clock, CheckCircle2, MoreVertical, Search, Reply } from "lucide-react"
import { Input } from "@/components/ui/input"
import NextImage from "next/image"

const mockInquiries = [
    {
        id: 1,
        propertyId: "p1",
        propertyTitle: "Luxury Villa in Colombo 7",
        propertyImage: "/properties/luxury-villa.jpg",
        agentName: "Kamal Perera",
        agentAvatar: "/avatars/kamal.jpg",
        message: "Is the price negotiable? I am interested in a site visit this weekend.",
        reply: "Hi John, thanks for your interest. The price is slightly negotiable. Let's schedule a visit.",
        date: "2 hours ago",
        status: "Replied",
    },
    {
        id: 2,
        propertyId: "p3",
        propertyTitle: "Apartment in Havelock City",
        propertyImage: "/properties/apartment.jpg",
        agentName: "Sarah Silva",
        agentAvatar: "/avatars/sarah.jpg",
        message: "Does this unit come with a parking slot?",
        reply: null,
        date: "1 day ago",
        status: "Pending",
    },
    {
        id: 3,
        propertyId: "p5",
        propertyTitle: "Beachfront Land in Galle",
        propertyImage: "/properties/land.jpg",
        agentName: "Ravi Jayawardena",
        agentAvatar: "/avatars/ravi.jpg",
        message: "Can you send me the survey plan?",
        reply: "Sent to your email.",
        date: "3 days ago",
        status: "Resolved",
    },
]

export default function InquiriesPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-third">Inquiries</h1>
                    <p className="text-muted-foreground mt-1">Track your messages and property requests.</p>
                </div>
                <div className="relative w-full sm:w-auto rounded-lg border border-border bg-white">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input type="search" placeholder="Search inquiries..." className="pl-9 w-full sm:w-64" />
                </div>
            </div>

            <div className="space-y-4">
                {mockInquiries.map((inquiry) => (
                    <Card key={inquiry.id} className="border-border/60 shadow-sm hover:shadow-md transition-all duration-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <div className="flex items-center gap-4">
                                <div className="relative h-12 w-12 rounded-lg overflow-hidden border border-border">
                                    {/* Placeholder for property image, fallback to colored box */}
                                    <div className="bg-secondary/20 h-full w-full flex items-center justify-center text-xs font-bold text-secondary">
                                        IMG
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-primary">{inquiry.propertyTitle}</h3>
                                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                                        To: {inquiry.agentName}
                                    </p>
                                </div>
                            </div>
                            <Badge variant={inquiry.status === "Replied" ? "default" : inquiry.status === "Pending" ? "secondary" : "outline"}>
                                {inquiry.status}
                            </Badge>
                        </CardHeader>
                        <CardContent className="pt-2">
                            <div className="bg-gray-50 p-4 rounded-lg border border-border/40 relative">
                                <div className="flex gap-3">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={mockUser.avatar} />
                                        <AvatarFallback>ME</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <p className="text-sm font-semibold text-gray-900">You</p>
                                            <span className="text-xs text-muted-foreground">{inquiry.date}</span>
                                        </div>
                                        <p className="text-sm text-gray-700 leading-relaxed">{inquiry.message}</p>
                                    </div>
                                </div>

                                {inquiry.reply && (
                                    <div className="mt-4 pt-4 border-t border-border/40 flex gap-3">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback className="bg-primary text-white">{inquiry.agentName[0]}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <p className="text-sm font-semibold text-primary">{inquiry.agentName}</p>
                                                <span className="text-xs text-muted-foreground">Agent</span>
                                            </div>
                                            <p className="text-sm text-gray-700 leading-relaxed">{inquiry.reply}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Action Footer */}
                            <div className="flex justify-end gap-2 mt-4">
                                <Button variant="outline" size="sm" className="h-8 text-xs">
                                    View Property
                                </Button>
                                <Button size="sm" className="h-8 text-xs gap-2">
                                    <Reply className="h-3 w-3" />
                                    Reply
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
