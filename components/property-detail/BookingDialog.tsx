"use client"

import { useState } from "react"
import { format } from "date-fns"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { CalendarDays, Clock, Send } from "lucide-react"
import { cn } from "@/lib/utils"

interface BookingDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    propertyTitle: string
    listingId: string
}

const timeSlots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "01:00 PM",
    "01:30 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
    "05:00 PM",
]

export function BookingDialog({
    open,
    onOpenChange,
    propertyTitle,
    listingId,
}: BookingDialogProps) {
    const [name, setName] = useState("")
    const [phone, setPhone] = useState("")
    const [email, setEmail] = useState("")
    const [date, setDate] = useState<Date | undefined>(undefined)
    const [time, setTime] = useState("")
    const [message, setMessage] = useState("")
    const [calendarOpen, setCalendarOpen] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Booking submitted:", {
            name, phone, email,
            date: date ? format(date, "PPP") : "",
            time, message,
            propertyTitle, listingId,
        })
        onOpenChange(false)
        setName(""); setPhone(""); setEmail("")
        setDate(undefined); setTime(""); setMessage("")
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md w-[95vw] bg-white dark:bg-gray-900 rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Book Appointment</DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                        Schedule a visit for <span className="font-semibold text-foreground">{propertyTitle}</span>
                        <br />
                        <span className="text-xs">Listing: {listingId}</span>
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 mt-2">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-sm">Full Name</Label>
                        <Input
                            id="name"
                            placeholder="Your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="rounded-xl"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                            <Label htmlFor="phone" className="text-sm">Phone</Label>
                            <Input
                                id="phone"
                                type="tel"
                                placeholder="+94 7X XXX XXXX"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                                className="rounded-xl"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-sm">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="rounded-xl"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {/* Date Picker */}
                        <div className="space-y-2">
                            <Label className="text-sm">Preferred Date</Label>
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
                            <Label className="text-sm">Preferred Time</Label>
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
                        <Label htmlFor="message" className="text-sm">Message (optional)</Label>
                        <Textarea
                            id="message"
                            placeholder="Any special requests or questions..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            rows={3}
                            className="rounded-xl resize-none"
                        />
                    </div>

                    <DialogFooter className="pt-2">
                        <Button
                            type="submit"
                            className="w-full bg-primary hover:bg-secondary text-white rounded-full h-11 font-semibold shadow-lg hover:shadow-2xl transition-all duration-300 gap-2"
                        >
                            <Send className="h-4 w-4" />
                            Confirm Booking
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
