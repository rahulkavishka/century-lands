"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"
import { mockAppointments } from "@/data/mockAppointments"
import { Calendar, Clock, MapPin, Phone, MoreHorizontal } from "lucide-react"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/* Helper for status colors */
const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
        case "confirmed": return "bg-green-100 text-green-800 border-green-200"
        case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-200"
        case "completed": return "bg-gray-100 text-gray-800 border-gray-200"
        case "cancelled": return "bg-red-100 text-red-800 border-red-200"
        default: return "bg-gray-100 text-gray-800"
    }
}

export default function AppointmentsPage() {
    const upcoming = mockAppointments.filter(a => ["Confirmed", "Pending"].includes(a.status))
    const past = mockAppointments.filter(a => !["Confirmed", "Pending"].includes(a.status))

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-third">Appointments</h1>
                <p className="text-muted-foreground mt-1">Manage your upcoming site visits and property tours.</p>
            </div>

            {/* Upcoming Appointments */}
            <Card className="border-border/60 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg font-bold text-third flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-secondary" />
                        Upcoming Visits
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {upcoming.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Property</TableHead>
                                    <TableHead>Date & Time</TableHead>
                                    <TableHead>Agent</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {upcoming.map((apt) => (
                                    <TableRow key={apt.id}>
                                        <TableCell className="font-medium">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-primary">{apt.propertyTitle}</span>
                                                <span className="text-xs text-muted-foreground capitalize">{apt.type}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col text-sm">
                                                <div className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {apt.date}</div>
                                                <div className="flex items-center gap-1.5 text-muted-foreground"><Clock className="h-3 w-3" /> {apt.time}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col text-sm">
                                                <span>{apt.agentName}</span>
                                                <span className="text-xs text-muted-foreground flex items-center gap-1"><Phone className="h-3 w-3" /> {apt.agentPhone}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={getStatusColor(apt.status)}>
                                                {apt.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem>Reschedule</DropdownMenuItem>
                                                    <DropdownMenuItem>Contact Agent</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="text-destructive">Cancel Appointment</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                        <div className="text-center py-10 text-muted-foreground">No upcoming appointments.</div>
                    )}
                </CardContent>
            </Card>

            {/* Past Appointments */}
            <div className="pt-4">
                <Card className="border-border/60 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-xl font-bold text-third">Past & Cancelled</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Property</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Notes</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {past.map((apt) => (
                                    <TableRow key={apt.id} className="opacity-70 hover:opacity-100 transition-opacity">
                                        <TableCell className="font-medium">{apt.propertyTitle}</TableCell>
                                        <TableCell>{apt.date}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={getStatusColor(apt.status)}>
                                                {apt.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right text-muted-foreground italic text-sm">
                                            {apt.notes || "-"}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
