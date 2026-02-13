"use strict";
"use client"

import { useState } from "react"
import { mockAppointments as initialAppointments } from "@/data/mockAppointments"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, CheckCircle, XCircle } from "lucide-react"
import { BackgroundDecor } from "@/components/BackgroundDecor";

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import { format } from "date-fns"
import { Calendar as CalendarIcon, Clock, Send, CalendarDays } from "lucide-react"
import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export default function AdminAppointmentsPage() {
    const [appointments, setAppointments] = useState(initialAppointments)
    const [searchTerm, setSearchTerm] = useState("")
    const [filterType, setFilterType] = useState("All")
    const [filterStatus, setFilterStatus] = useState("All")

    // Form State
    const [date, setDate] = useState<Date | undefined>(undefined)
    const [time, setTime] = useState("")
    const [calendarOpen, setCalendarOpen] = useState(false)

    const filteredAppointments = appointments.filter(apt => {
        const matchesSearch =
            apt.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            apt.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesType = filterType === "All" || apt.type === filterType
        const matchesStatus = filterStatus === "All" || apt.status === filterStatus

        return matchesSearch && matchesType && matchesStatus
    })

    const handleStatusChange = (id: number, newStatus: string) => {
        setAppointments(appointments.map(apt =>
            apt.id === id ? { ...apt, status: newStatus } : apt
        ))
    }

    const timeSlots = [
        "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
        "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
        "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM"
    ]

    return (
        <div className="p-4 space-y-4">
            <BackgroundDecor />
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Appointments</h2>
                    <p className="text-muted-foreground">Manage property viewings and meetings.</p>
                </div>
                <div className="flex gap-2">
                    {/*<Button variant="outline">
                        <CalendarIcon className="mr-2 h-4 w-4" /> Calendar View
                    </Button>*/}
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button className="hover:bg-secondary">Book Appointment</Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md w-[95vw] bg-white dark:bg-gray-900 rounded-2xl">
                            <DialogHeader>
                                <DialogTitle className="text-xl font-bold">Book Appointment</DialogTitle>
                                <DialogDescription className="text-sm text-muted-foreground">
                                    Schedule a new property viewing or meeting.
                                </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-4 mt-2">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-sm">Customer Name</Label>
                                    <Input id="name" placeholder="Full Name" className="rounded-xl" />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="property" className="text-sm">Property</Label>
                                    <Select>
                                        <SelectTrigger className="rounded-xl">
                                            <SelectValue placeholder="Select Property" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="p1">Luxury Villa in Colombo 7</SelectItem>
                                            <SelectItem value="p2">Modern City Apartment</SelectItem>
                                            <SelectItem value="p3">Apartment in Havelock City</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    {/* Date Picker */}
                                    <div className="space-y-2">
                                        <Label className="text-sm">Date</Label>
                                        <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    className={cn(
                                                        "w-full justify-start text-left font-normal rounded-xl h-9 gap-2",
                                                        !date && "text-muted-foreground"
                                                    )}
                                                >
                                                    <CalendarDays className="h-4 w-4 shrink-0" />
                                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    selected={date}
                                                    onSelect={(d) => { setDate(d); setCalendarOpen(false) }}
                                                    disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                                                />
                                            </PopoverContent>
                                        </Popover>
                                    </div>

                                    {/* Time Select */}
                                    <div className="space-y-2">
                                        <Label className="text-sm">Time</Label>
                                        <Select value={time} onValueChange={setTime}>
                                            <SelectTrigger className="rounded-xl h-9">
                                                <div className="flex items-center gap-2">
                                                    <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                                                    <SelectValue placeholder="Pick a time" />
                                                </div>
                                            </SelectTrigger>
                                            <SelectContent>
                                                {timeSlots.map((slot) => (
                                                    <SelectItem key={slot} value={slot}>
                                                        {slot}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="type" className="text-sm">Appointment Type</Label>
                                    <Select>
                                        <SelectTrigger className="rounded-xl">
                                            <SelectValue placeholder="Select Type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Site Visit">Site Visit</SelectItem>
                                            <SelectItem value="Virtual Tour">Virtual Tour</SelectItem>
                                            <SelectItem value="Meeting">Meeting</SelectItem>
                                            <SelectItem value="Closing">Closing</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="notes" className="text-sm">Notes (Optional)</Label>
                                    <Textarea
                                        id="notes"
                                        placeholder="Any special requests..."
                                        className="rounded-xl resize-none"
                                        rows={3}
                                    />
                                </div>
                            </div>

                            <DialogFooter className="pt-2">
                                <Button className="w-full bg-primary hover:bg-secondary text-white rounded-full h-11 font-semibold shadow-lg hover:shadow-2xl transition-all duration-300 gap-2">
                                    <Send className="h-4 w-4" />
                                    Confirm Booking
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <div className="flex flex-row items-center gap-4 w-full">
                <div className="relative flex-1 bg-white rounded-md">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search appointments..."
                        className="pl-9 w-full"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Filters */}
                <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-[180px] bg-white">
                        <SelectValue placeholder="Appointment Type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Types</SelectItem>
                        <SelectItem value="Site Visit">Site Visit</SelectItem>
                        <SelectItem value="Virtual Tour">Virtual Tour</SelectItem>
                        <SelectItem value="Meeting">Meeting</SelectItem>
                        <SelectItem value="Closing">Closing</SelectItem>
                    </SelectContent>
                </Select>

                <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-[180px] bg-white">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Statuses</SelectItem>
                        <SelectItem value="Confirmed">Confirmed</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader className="bg-slate-100">
                        <TableRow>
                            <TableHead className="pl-10">Customer</TableHead>
                            <TableHead>Property</TableHead>
                            <TableHead>Date & Time</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right pr-10">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredAppointments.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    No appointments found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredAppointments.map((apt) => (
                                <TableRow key={apt.id}>
                                    <TableCell className="font-medium pl-10">
                                        <div>{apt.customerName}</div>
                                        <div className="text-xs text-muted-foreground">{apt.email}</div>
                                    </TableCell>
                                    <TableCell className="max-w-[200px] truncate" title={apt.propertyTitle}>
                                        {apt.propertyTitle}
                                    </TableCell>
                                    <TableCell>
                                        <div>{apt.date}</div>
                                        <div className="text-xs text-muted-foreground">{apt.time}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{apt.type}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            apt.status === "Confirmed" ? "default" :
                                                apt.status === "Pending" ? "secondary" :
                                                    "destructive"
                                        }>
                                            {apt.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right pr-10">
                                        <div className="flex justify-end gap-2">
                                            {apt.status === "Pending" && (
                                                <>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                                                        onClick={() => handleStatusChange(apt.id, "Confirmed")}
                                                    >
                                                        <CheckCircle className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                        onClick={() => handleStatusChange(apt.id, "Cancelled")}
                                                    >
                                                        <XCircle className="h-4 w-4" />
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
