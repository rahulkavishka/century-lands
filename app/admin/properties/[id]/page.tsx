"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChevronLeft, Upload, X } from "lucide-react"
import Link from "next/link"
import NextImage from "next/image"
import { useParams } from "next/navigation"
import { properties } from "@/data/mockProperties"
import { BackgroundDecor } from "@/components/BackgroundDecor"

export default function EditPropertyPage() {
    const params = useParams()
    const id = params?.id

    // State
    const [title, setTitle] = useState("")
    const [price, setPrice] = useState("")
    const [type, setType] = useState("")
    const [address, setAddress] = useState("")
    const [city, setCity] = useState("")
    const [district, setDistrict] = useState("")
    const [beds, setBeds] = useState("")
    const [baths, setBaths] = useState("")
    const [size, setSize] = useState("")
    const [landSize, setLandSize] = useState("")
    const [description, setDescription] = useState("")
    const [status, setStatus] = useState("available")
    const [images, setImages] = useState<string[]>([])

    // Load Data
    useEffect(() => {
        if (id) {
            const property = properties.find(p => p.id === Number(id))
            if (property) {
                setTitle(property.title)
                setPrice(property.price)
                setType(property.propertyType.toLowerCase())
                setAddress(property.address)
                setCity(property.location) // Assuming location maps to City
                setDistrict("colombo") // Default or derive if possible
                setBeds(property.beds.toString())
                setBaths(property.baths.toString())
                setSize(property.size)
                setLandSize(property.landSize)
                setDescription(property.description)
                setStatus(property.status === "Sold" ? "sold" : property.status === "Under Offer" ? "under-offer" : "available")
                setImages([...property.images])
            }
        }
    }, [id])

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const newImage = URL.createObjectURL(e.target.files[0])
            setImages([...images, newImage])
        }
    }

    const removeImage = (index: number) => {
        setImages(images.filter((_, i) => i !== index))
    }

    return (
        <div className="p-6 space-y-6 min-h-screen">
            <BackgroundDecor />
            {/* Header */}
            <div className="flex items-center gap-2">
                <Link href="/admin/properties">
                    <Button variant="outline" size="icon" className="h-8 w-8 mr-2">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Edit Property</h2>
                    <p className="text-muted-foreground">Update property details and gallery.</p>
                </div>
                <div className="ml-auto flex gap-2">
                    <Button variant="outline" className="hover:bg-accent">Discard Changes</Button>
                    <Button className="hover:bg-secondary">Save Updates</Button>
                </div>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                {/* Left Column: Details */}
                <div className="md:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Property Details</CardTitle>
                            <CardDescription>Basic information about the property.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Property Title</Label>
                                <Input id="title" value={title} onChange={e => setTitle(e.target.value)} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="price">Price (LKR)</Label>
                                    <Input id="price" value={price} onChange={e => setPrice(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="type">Property Type</Label>
                                    <Select value={type} onValueChange={setType}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="house">House</SelectItem>
                                            <SelectItem value="land">Land</SelectItem>
                                            <SelectItem value="commercial">Commercial</SelectItem>
                                            {/* Normalize lowercase/uppercase if needed, dependent on mock data */}
                                            <SelectItem value="villa">Villa</SelectItem>
                                            <SelectItem value="apartment">Apartment</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    className="min-h-[120px]"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid md:grid-cols-2 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Location</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" value={address} onChange={e => setAddress(e.target.value)} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" value={city} onChange={e => setCity(e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="district">District</Label>
                                        <Select value={district} onValueChange={setDistrict}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select district" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="colombo">Colombo</SelectItem>
                                                <SelectItem value="gampaha">Gampaha</SelectItem>
                                                <SelectItem value="kandy">Kandy</SelectItem>
                                                <SelectItem value="galle">Galle</SelectItem>
                                                <SelectItem value="nuwara eliya">Nuwara Eliya</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Features</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="beds">Bedrooms</Label>
                                    <Input id="beds" type="number" min="0" value={beds} onChange={e => setBeds(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="baths">Bathrooms</Label>
                                    <Input id="baths" type="number" min="0" value={baths} onChange={e => setBaths(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="size">Size (sqft)</Label>
                                    <Input id="size" value={size} onChange={e => setSize(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="landSize">Land Size</Label>
                                    <Input id="landSize" value={landSize} onChange={e => setLandSize(e.target.value)} />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Right Column: Media & Status */}
                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Status</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Availability</Label>
                                <Select value={status} onValueChange={setStatus}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="available">Available</SelectItem>
                                        <SelectItem value="under-offer">Under Offer</SelectItem>
                                        <SelectItem value="sold">Sold</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Media</CardTitle>
                            <CardDescription>Update property images.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer relative">
                                <input
                                    type="file"
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    onChange={handleImageUpload}
                                    accept="image/*"
                                />
                                <Upload className="h-8 w-8 text-muted-foreground mb-4" />
                                <p className="text-sm font-medium">Click to upload</p>
                                <p className="text-xs text-muted-foreground mt-1">SVG, PNG, JPG or GIF</p>
                            </div>

                            {/* Image Preview Grid */}
                            <div className="grid grid-cols-2 gap-2">
                                {images.map((img, i) => (
                                    <div key={i} className="relative aspect-square rounded-md overflow-hidden border group">
                                        <NextImage src={img} alt="Preview" fill className="object-cover" />
                                        <button
                                            onClick={() => removeImage(i)}
                                            className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
