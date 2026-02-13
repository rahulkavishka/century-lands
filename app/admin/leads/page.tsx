"use strict";
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Plus, UserPlus, Search, Filter, Phone, Mail, Calendar, DollarSign, MapPin } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BackgroundDecor } from "@/components/BackgroundDecor"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"

// Mock Data
const initialLeads = [
    { id: 1, name: "John Doe", email: "john@example.com", phone: "077 123 4567", interest: "Luxury Villa", budget: "50M", stage: "New", source: "Website", date: "Feb 10" },
    { id: 2, name: "Sarah Smith", email: "sarah@example.com", phone: "077 765 4321", interest: "Apartment in Col 7", budget: "45M", stage: "Contacted", source: "Referral", date: "Feb 08" },
    { id: 3, name: "Michael Lee", email: "mike@example.com", phone: "071 234 5678", interest: "Land in Kandy", budget: "20M", stage: "Qualified", source: "Social Media", date: "Feb 05" },
    { id: 4, name: "Emily Davis", email: "emily@example.com", phone: "075 555 5555", interest: "Beachfront Property", budget: "80M", stage: "New", source: "Website", date: "Feb 12" },
    { id: 5, name: "Robert Brown", email: "rob@example.com", phone: "072 222 2222", interest: "Commercial Space", budget: "100M", stage: "Closed", source: "Agent", date: "Jan 20" },
    { id: 6, name: "David Wilson", email: "david.w@example.com", phone: "077 111 2233", interest: "City Apartment", budget: "35M", stage: "Contacted", source: "Ad Campaign", date: "Feb 09" },
    { id: 7, name: "Jennifer Lopez", email: "jen.l@example.com", phone: "076 333 4444", interest: "Colonial House", budget: "120M", stage: "Qualified", source: "Walk-in", date: "Feb 01" },
    { id: 8, name: "James Carter", email: "james.c@example.com", phone: "071 555 6666", interest: "Tea Estate", budget: "250M", stage: "New", source: "Website", date: "Feb 13" },
    { id: 9, name: "Patricia Garcia", email: "patty.g@example.com", phone: "070 888 9999", interest: "Penthouse", budget: "90M", stage: "Negotiation", source: "Referral", date: "Feb 11" },
    { id: 10, name: "Robert Miller", email: "rob.m@example.com", phone: "077 444 7777", interest: "Studio Apt", budget: "15M", stage: "New", source: "Social Media", date: "Feb 13" },
    { id: 11, name: "Linda Taylor", email: "linda.t@example.com", phone: "075 222 3333", interest: "Suburban Home", budget: "25M", stage: "Contacted", source: "Website", date: "Feb 07" },
    { id: 12, name: "William Anderson", email: "will.a@example.com", phone: "071 999 0000", interest: "Beach Land", budget: "40M", stage: "Qualified", source: "Agent", date: "Feb 03" },
]

const stages = ["New", "Contacted", "Qualified", "Negotiation", "Closed"]

export default function AdminLeadsPage() {
    const [leads, setLeads] = useState(initialLeads)
    const [isAddOpen, setIsAddOpen] = useState(false)

    // Form State
    const [newLead, setNewLead] = useState({
        name: "", email: "", phone: "", interest: "", budget: "", stage: "New", source: "Website"
    })

    const getLeadsByStage = (stage: string) => leads.filter(lead => lead.stage === stage)

    const handleAddLead = (e: React.FormEvent) => {
        e.preventDefault()
        const lead = {
            id: leads.length + 1,
            ...newLead,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
        }
        setLeads([...leads, lead])
        setIsAddOpen(false)
        setNewLead({ name: "", email: "", phone: "", interest: "", budget: "", stage: "New", source: "Website" })
    }

    return (
        <div className="p-6 h-[850px] overflow-hidden flex flex-col space-y-4">
            <BackgroundDecor />

            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Leads CRM</h2>
                    <p className="text-muted-foreground">Manage your sales pipeline and track potential clients.</p>
                </div>
                <div className="flex gap-2">
                    {/*<Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" /> Filter
                    </Button>*/}
                    <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                        <DialogTrigger asChild>
                            <Button className="hover:bg-secondary">
                                <UserPlus className="mr-2 h-4 w-4" /> Add Lead
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px] rounded-2xl">
                            <DialogHeader>
                                <DialogTitle>Add New Lead</DialogTitle>
                                <DialogDescription>
                                    Enter the details of the potential client.
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={handleAddLead} className="space-y-4 py-2">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        placeholder="EX: John Doe"
                                        className="rounded-xl"
                                        required
                                        value={newLead.name}
                                        onChange={e => setNewLead({ ...newLead, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="john@example.com"
                                            className="rounded-xl"
                                            value={newLead.email}
                                            onChange={e => setNewLead({ ...newLead, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone</Label>
                                        <Input
                                            id="phone"
                                            placeholder="077 123 4567"
                                            className="rounded-xl"
                                            required
                                            value={newLead.phone}
                                            onChange={e => setNewLead({ ...newLead, phone: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="interest">Interested Property / Type</Label>
                                    <Input
                                        id="interest"
                                        placeholder="Ex: Luxury Villa in Colombo"
                                        className="rounded-xl"
                                        required
                                        value={newLead.interest}
                                        onChange={e => setNewLead({ ...newLead, interest: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="budget">Budget (LKR)</Label>
                                        <Input
                                            id="budget"
                                            placeholder="Ex: 50M"
                                            className="rounded-xl"
                                            value={newLead.budget}
                                            onChange={e => setNewLead({ ...newLead, budget: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="source">Source</Label>
                                        <Select
                                            value={newLead.source}
                                            onValueChange={val => setNewLead({ ...newLead, source: val })}
                                        >
                                            <SelectTrigger className="rounded-xl">
                                                <SelectValue placeholder="Select Source" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Website">Website</SelectItem>
                                                <SelectItem value="Referral">Referral</SelectItem>
                                                <SelectItem value="Social Media">Social Media</SelectItem>
                                                <SelectItem value="Agent">Agent</SelectItem>
                                                <SelectItem value="Walk-in">Walk-in</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="stage">Initial Stage</Label>
                                    <Select
                                        value={newLead.stage}
                                        onValueChange={val => setNewLead({ ...newLead, stage: val })}
                                    >
                                        <SelectTrigger className="rounded-xl">
                                            <SelectValue placeholder="Select Stage" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {stages.map(stage => (
                                                <SelectItem key={stage} value={stage}>{stage}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <DialogFooter className="pt-2">
                                    <Button type="submit" className="w-full rounded-full hover:bg-secondary">Add Lead</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 overflow-x-auto">
                <div className="flex gap-4 h-full min-w-[1200px]">
                    {stages.map((stage) => (
                        <div key={stage} className="flex-1 flex flex-col bg-slate-50/80 rounded-xl border border-slate-200/60 p-3">
                            {/* Column Header */}
                            <div className="flex items-center justify-between mb-3 px-1">
                                <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-500">
                                    {stage}
                                </h3>
                                <Badge variant="secondary" className="rounded-full bg-white shadow-sm text-slate-600 font-mono">
                                    {getLeadsByStage(stage).length}
                                </Badge>
                            </div>

                            {/* Cards Container */}
                            <ScrollArea className="flex-1 -mx-2 px-2">
                                <div className="space-y-3 pb-2">
                                    {getLeadsByStage(stage).map((lead) => (
                                        <Card key={lead.id} className="cursor-pointer hover:shadow-md transition-all duration-200 border-l-4 border-l-transparent hover:border-l-primary group">
                                            <CardContent className="p-3">
                                                {/* Header: Name + Menu */}
                                                <div className="flex justify-between items-start mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <Avatar className="h-6 w-6">
                                                            <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
                                                                {lead.name.substring(0, 2).toUpperCase()}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <span className="font-semibold text-sm text-slate-800">{lead.name}</span>
                                                    </div>
                                                    <Button variant="ghost" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <MoreHorizontal className="h-3 w-3 text-slate-400" />
                                                    </Button>
                                                </div>

                                                {/* Interest */}
                                                <div className="text-xs font-medium text-slate-600 mb-2 truncate">
                                                    {lead.interest}
                                                </div>

                                                {/* Details Grid */}
                                                <div className="grid grid-cols-2 gap-y-1 gap-x-2 text-[10px] text-slate-500 mb-3">
                                                    <div className="flex items-center gap-1">
                                                        <DollarSign className="h-3 w-3" />
                                                        {lead.budget}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {lead.date}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Phone className="h-3 w-3" />
                                                        {lead.phone}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <MapPin className="h-3 w-3" />
                                                        {lead.source}
                                                    </div>
                                                </div>

                                                {/* Footer Tags */}
                                                <div className="flex flex-wrap gap-1">
                                                    <Badge variant="outline" className="text-[10px] h-5 px-1.5 font-normal bg-slate-50">
                                                        {lead.source}
                                                    </Badge>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}

                                    {getLeadsByStage(stage).length === 0 && (
                                        <div className="h-24 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center text-xs text-slate-400">
                                            Drop leads here
                                        </div>
                                    )}
                                </div>
                            </ScrollArea>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
