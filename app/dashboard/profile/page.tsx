"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { mockUser } from "@/data/mockUser"
import { Camera, User, Lock, Bell, FileText, AlertTriangle, ShieldCheck } from "lucide-react"

export default function ProfilePage() {
    return (
        <div className="space-y-6">
            <Tabs defaultValue="general" className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-third">Profile Settings</h1>
                        <p className="text-muted-foreground mt-1">Manage your account settings and preferences.</p>
                    </div>
                    <TabsList className="bg-white border border-border/50 p-1 rounded-xl h-auto flex-wrap">
                        <TabsTrigger value="general" className="py-2 data-[state=active]:bg-secondary/10 data-[state=active]:text-secondary rounded-lg">General</TabsTrigger>
                        <TabsTrigger value="security" className="py-2 data-[state=active]:bg-secondary/10 data-[state=active]:text-secondary rounded-lg">Security</TabsTrigger>
                        <TabsTrigger value="notifications" className="py-2 data-[state=active]:bg-secondary/10 data-[state=active]:text-secondary rounded-lg">Notifications</TabsTrigger>
                        <TabsTrigger value="documents" className="py-2 data-[state=active]:bg-secondary/10 data-[state=active]:text-secondary rounded-lg">Documents</TabsTrigger>
                    </TabsList>
                </div>

                {/* ─── GENERAL TAB ─── */}
                <TabsContent value="general" className="space-y-6">
                    <Card className="border-border/60">
                        <CardHeader>
                            <CardTitle>Profile Information</CardTitle>
                            <CardDescription>Update your photo and personal details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            {/* Photo Upload */}
                            <div className="flex flex-col sm:flex-row items-center gap-6">
                                <div className="relative group">
                                    <Avatar className="h-24 w-24 border-2 border-dashed border-gray-300">
                                        <AvatarImage src={mockUser.avatar} />
                                        <AvatarFallback className="text-2xl bg-gray-100 text-gray-400">JP</AvatarFallback>
                                    </Avatar>
                                    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                                        <Camera className="h-8 w-8 text-white" />
                                    </div>
                                </div>
                                <div className="flex-1 text-center sm:text-left">
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <Button variant="outline" size="sm">Change Avatar</Button>
                                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Remove</Button>
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-2">JPG, GIF or PNG. Max size of 800K</p>
                                </div>
                            </div>

                            <Separator />

                            {/* Personal Info Form */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="fullName">Full Name</Label>
                                    <Input id="fullName" defaultValue={mockUser.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" defaultValue={mockUser.email} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" type="tel" defaultValue={mockUser.phone} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" defaultValue={mockUser.address} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Bio / About (Optional)</Label>
                                <Textarea placeholder="Tell us a little about yourself" className="resize-none" />
                            </div>

                        </CardContent>
                        <CardFooter className="flex justify-end gap-2 border-t border-border/40 p-4 bg-gray-50/50">
                            <Button variant="ghost">Cancel</Button>
                            <Button>Save Changes</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                {/* ─── SECURITY TAB ─── */}
                <TabsContent value="security" className="space-y-6">
                    <Card className="border-border/60">
                        <CardHeader>
                            <CardTitle>Password</CardTitle>
                            <CardDescription>Change your password to keep your account secure.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 max-w-md">
                            <div className="space-y-2">
                                <Label htmlFor="current">Current Password</Label>
                                <Input id="current" type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="new">New Password</Label>
                                <Input id="new" type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirm">Confirm Password</Label>
                                <Input id="confirm" type="password" />
                            </div>
                        </CardContent>
                        <CardFooter className="border-t border-border/40 p-4 bg-gray-50/50">
                            <Button>Update Password</Button>
                        </CardFooter>
                    </Card>

                    <Card className="border-border/60">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Two-Factor Authentication</CardTitle>
                                    <CardDescription>Add an extra layer of security to your account.</CardDescription>
                                </div>
                                <Switch />
                            </div>
                        </CardHeader>
                    </Card>
                </TabsContent>

                {/* ─── NOTIFICATIONS TAB ─── */}
                <TabsContent value="notifications" className="space-y-6">
                    <Card className="border-border/60">
                        <CardHeader>
                            <CardTitle>Email Notifications</CardTitle>
                            <CardDescription>Choose what you want to be notified about.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label className="text-base">Price Alerts</Label>
                                    <p className="text-sm text-muted-foreground">Get notified when a saved property price drops.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label className="text-base">New Listings</Label>
                                    <p className="text-sm text-muted-foreground">Get notified about new properties in your preferred area.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label className="text-base">Marketing Emails</Label>
                                    <p className="text-sm text-muted-foreground">Receive updates about new features and promotions.</p>
                                </div>
                                <Switch />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* ─── DOCUMENTS TAB ─── */}
                <TabsContent value="documents" className="space-y-6">
                    <Card className="border-border/60">
                        <CardHeader>
                            <CardTitle>Verification Documents</CardTitle>
                            <CardDescription>Upload necessary documents for property transactions.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
                                <div className="h-10 w-10 text-muted-foreground mb-4">
                                    <FileText className="h-full w-full" />
                                </div>
                                <h3 className="font-semibold text-primary">Upload ID / Passport</h3>
                                <p className="text-sm text-muted-foreground mt-1 mb-4">Drag and drop or click to upload</p>
                                <Button variant="outline" size="sm">Select File</Button>
                            </div>

                            <div>
                                <h4 className="font-medium text-sm mb-3">Uploaded Documents</h4>
                                <div className="flex items-center p-3 border rounded-lg bg-gray-50 justify-between">
                                    <div className="flex items-center gap-3">
                                        <ShieldCheck className="h-5 w-5 text-green-600" />
                                        <div>
                                            <p className="text-sm font-medium">NIC_Copy_Front.jpg</p>
                                            <p className="text-xs text-muted-foreground">Uploaded on Jan 12, 2024</p>
                                        </div>
                                    </div>
                                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Verified</Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

            </Tabs>

            {/* Danger Zone */}
            <div className="mt-12">
                <Card className="border-destructive/30 bg-destructive/20">
                    <CardHeader>
                        <CardTitle className="text-destructive flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5" />
                            Danger Zone
                        </CardTitle>
                        <CardDescription>Irreversible actions for your account.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900">Delete Account</p>
                                <p className="text-sm text-muted-foreground">Permanently remove your account and all data.</p>
                            </div>
                            <Button variant="destructive">Delete Account</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
