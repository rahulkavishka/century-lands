"use strict";
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Mail, Phone, MessageSquare } from "lucide-react"
import { Separator } from "@/components/ui/separator"

const initialInquiries = [
    {
        id: 1,
        name: "Samantha Perera",
        email: "samantha.p@example.com",
        phone: "+94 77 123 4567",
        property: "Luxury Villa in Colombo 7",
        message: "Hi, I'm interested in viewing this property. Is it still available?",
        date: "2024-02-12",
        status: "New",
    },
    {
        id: 2,
        name: "David Mueller",
        email: "david.m@example.com",
        phone: "+94 71 987 6543",
        property: "Modern City Apartment",
        message: "Can you send me the floor plan and brochure for this apartment?",
        date: "2024-02-11",
        status: "Replied",
    },
    {
        id: 3,
        name: "Fathima R.",
        email: "fathima@example.com",
        phone: "+94 76 555 1234",
        property: "General Inquiry",
        message: "Do you have any commercial properties for rent in Galle Road?",
        date: "2024-02-10",
        status: "New",
    },
]

export default function AdminInquiriesPage() {
    const [inquiries, setInquiries] = useState(initialInquiries)
    const [selectedId, setSelectedId] = useState<number | null>(null)

    const selectedInquiry = inquiries.find(i => i.id === selectedId)

    return (
        <div className="flex h-[calc(100vh-65px)]">
            {/* List Sidebar */}
            <div className="w-1/3 border-r bg-white flex flex-col">
                <div className="p-4 border-b space-y-4">
                    <h2 className="text-xl font-bold">Inquiries</h2>
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search messages..." className="pl-9" />
                    </div>
                </div>
                <div className="flex-1 overflow-auto">
                    {inquiries.map((inquiry) => (
                        <div
                            key={inquiry.id}
                            className={`p-4 border-b cursor-pointer hover:bg-muted/50 transition-colors ${selectedId === inquiry.id ? "bg-muted" : ""}`}
                            onClick={() => setSelectedId(inquiry.id)}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <h4 className={`text-sm font-semibold ${inquiry.status === "New" ? "text-primary" : ""}`}>
                                    {inquiry.name}
                                </h4>
                                <span className="text-xs text-muted-foreground">{inquiry.date}</span>
                            </div>
                            <p className="text-sm font-medium truncate mb-1">{inquiry.property}</p>
                            <p className="text-xs text-muted-foreground line-clamp-2">{inquiry.message}</p>
                            {inquiry.status === "New" && (
                                <Badge variant="secondary" className="mt-2 text-[10px] h-5">New</Badge>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Detail View */}
            <div className="flex-1 bg-gray-50/50 p-8 flex flex-col">
                {selectedInquiry ? (
                    <Card className="flex-1 flex flex-col shadow-none border-0 bg-transparent">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-2xl font-bold">{selectedInquiry.property}</h2>
                                <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Mail className="h-4 w-4" />
                                        <span className="text-sm">{selectedInquiry.email}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Phone className="h-4 w-4" />
                                        <span className="text-sm">{selectedInquiry.phone}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline">Archive</Button>
                                <Button>Reply</Button>
                            </div>
                        </div>
                        <Separator />
                        <div className="flex-1 py-6">
                            <div className="bg-white p-6 rounded-lg border shadow-sm">
                                <p className="text-sm text-muted-foreground mb-4">
                                    From: <span className="font-semibold text-foreground">{selectedInquiry.name}</span> on {selectedInquiry.date}
                                </p>
                                <p className="leading-relaxed">
                                    {selectedInquiry.message}
                                </p>
                            </div>
                        </div>
                    </Card>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
                        <MessageSquare className="h-12 w-12 mb-4 opacity-20" />
                        <p>Select an inquiry to view details</p>
                    </div>
                )}
            </div>
        </div>
    )
}
