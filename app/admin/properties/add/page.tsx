"use strict";
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft, Upload, X } from "lucide-react"
import Link from "next/link"
import NextImage from "next/image"
import { BackgroundDecor } from "@/components/BackgroundDecor";

export default function AddPropertyPage() {
    const [images, setImages] = useState<string[]>([])

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Mock upload - just adding a placeholder if file selected
        if (e.target.files && e.target.files[0]) {
            const newImage = URL.createObjectURL(e.target.files[0])
            setImages([...images, newImage])
        }
    }

    const removeImage = (index: number) => {
        setImages(images.filter((_, i) => i !== index))
    }

    return (
        <div className="p-4 space-y-4">
            <BackgroundDecor />
            {/* Header */}
            <div className="flex items-center gap-2">
                <Link href="/admin/properties">
                    <Button variant="outline" size="icon" className="h-8 w-8 mr-2">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Add Property</h2>
                    <p className="text-muted-foreground">Create a new property listing.</p>
                </div>
                <div className="ml-auto flex gap-2">
                    <Button variant="outline" className="hover:bg-accent">Discard</Button>
                    <Button className="hover:bg-secondary">Save Property</Button>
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
                        <CardContent className="space-y-2">
                            <div className="space-y-2">
                                <Label htmlFor="title">Property Title</Label>
                                <Input id="title" placeholder="e.g. Luxury Villa in Colombo 7" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="price">Price (LKR)</Label>
                                    <Input id="price" placeholder="e.g. 45,000,000" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="type">Property Type</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="house">House</SelectItem>
                                            <SelectItem value="land">Land</SelectItem>
                                            <SelectItem value="commercial">Commercial</SelectItem>
                                            <SelectItem value="apartment">Apartment</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Describe the property features, neighborhood, etc."
                                    className="min-h-[100px]"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid md:grid-cols-2 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Location</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" placeholder="e.g. 123 Flower Road, Colombo 07" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" placeholder="e.g. Colombo" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="district">District</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select district" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="colombo">Colombo</SelectItem>
                                                <SelectItem value="gampaha">Gampaha</SelectItem>
                                                <SelectItem value="kandy">Kandy</SelectItem>
                                                <SelectItem value="galle">Galle</SelectItem>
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
                                    <Input id="beds" type="number" min="0" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="baths">Bathrooms</Label>
                                    <Input id="baths" type="number" min="0" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="size">Size (sqft)</Label>
                                    <Input id="size" placeholder="e.g. 2500" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="landSize">Land Size (Perches)</Label>
                                    <Input id="landSize" placeholder="e.g. 15.5" />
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
                        <CardContent className="space-y-2">
                            <div className="space-y-2">
                                <Label>Availability</Label>
                                <Select defaultValue="available">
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
                            <CardDescription>Upload images of the property.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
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
