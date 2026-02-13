"use strict";
"use client"

import { BackgroundDecor } from "@/components/BackgroundDecor";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Building2, DollarSign, Users, Activity, CreditCard, TrendingUp } from "lucide-react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Line, LineChart, CartesianGrid, Legend, Area, AreaChart } from "recharts"

// Mock Data
const revenueData = [
    { name: "Jan", revenue: 45000, target: 40000 },
    { name: "Feb", revenue: 52000, target: 42000 },
    { name: "Mar", revenue: 48000, target: 44000 },
    { name: "Apr", revenue: 61000, target: 46000 },
    { name: "May", revenue: 55000, target: 48000 },
    { name: "Jun", revenue: 67000, target: 50000 },
]

const userGrowthData = [
    { name: "Jan", users: 120, active: 80 },
    { name: "Feb", users: 160, active: 110 },
    { name: "Mar", users: 240, active: 180 },
    { name: "Apr", users: 380, active: 290 },
    { name: "May", users: 510, active: 400 },
    { name: "Jun", users: 650, active: 520 },
]

const propertyViewsData = [
    { name: "Mon", views: 2400 },
    { name: "Tue", views: 1398 },
    { name: "Wed", views: 9800 },
    { name: "Thu", views: 3908 },
    { name: "Fri", views: 4800 },
    { name: "Sat", views: 3800 },
    { name: "Sun", views: 4300 },
]

export default function AdminDashboardPage() {
    return (
        <div className="p-4 space-y-4">
            <BackgroundDecor />
            <h2 className="text-3xl font-bold tracking-tight text-primary">Admin Dashboard</h2>

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-l-4 border-l-emerald-500 hover:shadow-lg transition-all duration-300 cursor-pointer bg-slate-50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle>Total Revenue</CardTitle>
                        <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
                            <DollarSign className="h-4 w-4 text-emerald-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$329,000</div>
                        <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                    </CardContent>
                </Card>
                <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer bg-slate-50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle>Total Users</CardTitle>
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <Users className="h-4 w-4 text-blue-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+2,350</div>
                        <p className="text-xs text-muted-foreground">+180 new users</p>
                    </CardContent>
                </Card>
                <Card className="border-l-4 border-l-violet-500 hover:shadow-lg transition-all duration-300 cursor-pointer bg-slate-50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle>Properties Sold</CardTitle>
                        <div className="h-8 w-8 rounded-full bg-violet-100 flex items-center justify-center">
                            <CreditCard className="h-4 w-4 text-violet-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+124</div>
                        <p className="text-xs text-muted-foreground">+19% from last month</p>
                    </CardContent>
                </Card>
                <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-all duration-300 cursor-pointer bg-slate-50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle>Active Now</CardTitle>
                        <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                            <Activity className="h-4 w-4 text-orange-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+573</div>
                        <p className="text-xs text-muted-foreground">+201 since last hour</p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Section */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">

                {/* Revenue vs Target */}
                <Card className="col-span-1 bg-slate-50">
                    <CardHeader>
                        <CardTitle>Total Revenue (6 Months)</CardTitle>
                        <CardDescription>Monthly revenue vs target performance.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={revenueData}>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                <Tooltip cursor={{ fill: 'transparent' }} />
                                <Legend />
                                <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Revenue" />
                                <Bar dataKey="target" fill="#707affff" radius={[4, 4, 0, 0]} name="Target" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* User Growth */}
                <Card className="col-span-1 bg-slate-50">
                    <CardHeader>
                        <CardTitle>User Growth</CardTitle>
                        <CardDescription>New registrations trend.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={userGrowthData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="users" stroke="#f63b3bff" strokeWidth={2} name="Total Users" />
                                <Line type="monotone" dataKey="active" stroke="#10b981" strokeWidth={2} name="Active Users" />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Property Views */}
                <Card className="col-span-1 bg-slate-50">
                    <CardHeader>
                        <CardTitle>Total Views</CardTitle>
                        <CardDescription>Weekly listing engagement.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={250}>
                            <AreaChart data={propertyViewsData}>
                                <defs>
                                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f65cc0ff" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#f65cc0ff" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip />
                                <Area type="monotone" dataKey="views" stroke="#f65cc0ff" fillOpacity={1} fill="url(#colorViews)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="col-span-1 bg-slate-50">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Latest system events.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            <div className="flex items-center">
                                <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full mr-4 bg-primary/10 items-center justify-center">
                                    <Building2 className="h-4 w-4 text-primary" />
                                </span>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">New Listing Added</p>
                                    <p className="text-sm text-muted-foreground">Ocean View Villa in Galle</p>
                                </div>
                                <div className="ml-auto font-medium">Just now</div>
                            </div>
                            <div className="flex items-center">
                                <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full mr-4 bg-orange-100 items-center justify-center">
                                    <Users className="h-4 w-4 text-orange-600" />
                                </span>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">New User Registered</p>
                                    <p className="text-sm text-muted-foreground">kamal.p@gmail.com</p>
                                </div>
                                <div className="ml-auto font-medium">5m ago</div>
                            </div>
                            <div className="flex items-center">
                                <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full mr-4 bg-blue-100 items-center justify-center">
                                    <Activity className="h-4 w-4 text-blue-600" />
                                </span>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Appointment Booked</p>
                                    <p className="text-sm text-muted-foreground">with Sarah Silva</p>
                                </div>
                                <div className="ml-auto font-medium">2h ago</div>
                            </div>
                            <div className="flex items-center">
                                <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full mr-4 bg-violet-100 items-center justify-center">
                                    <CreditCard className="h-4 w-4 text-violet-600" />
                                </span>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">New Sale Closed</p>
                                    <p className="text-sm text-muted-foreground">Luxury Appt, Colombo 03</p>
                                </div>
                                <div className="ml-auto font-medium">5h ago</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
