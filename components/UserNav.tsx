"use client"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CreditCard, LayoutDashboard, LogOut, Settings, User } from "lucide-react"
import Link from "next/link"
import { mockUser } from "@/data/mockUser"
import { useRouter } from "next/navigation"

import { cn } from "@/lib/utils"

interface UserNavProps {
    align?: "center" | "end" | "start";
    side?: "top" | "right" | "bottom" | "left";
    displayUserDetails?: boolean;
}

export function UserNav({ align = "end", side = "bottom", displayUserDetails = false }: UserNavProps) {
    const router = useRouter()

    const handleSignOut = () => {
        // In a real app, this would clear session/cookies
        router.push("/")
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className={cn(
                    "relative shrink-0",
                    displayUserDetails ? "w-full justify-start h-auto p-2 gap-3 rounded-xl hover:bg-white/10" : "h-10 w-10 rounded-full"
                )}>
                    {displayUserDetails ? (
                        <div className="h-10 w-10 rounded-full p-[3px] bg-[conic-gradient(from_0deg,hsl(var(--primary)),hsl(var(--secondary)),hsl(var(--accent)),hsl(var(--primary)))] shrink-0">
                            <Avatar className="h-full w-full border border-border">
                                <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
                                <AvatarFallback className="bg-primary text-white">
                                    {mockUser.name.split(" ").map((n) => n[0]).join("")}
                                </AvatarFallback>
                            </Avatar>
                        </div>
                    ) : (
                        <Avatar className="h-10 w-10 border border-border">
                            <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
                            <AvatarFallback className="bg-primary text-white">
                                {mockUser.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                        </Avatar>
                    )}

                    {displayUserDetails && (
                        <div className="flex flex-col items-start text-left">
                            <span className="text-sm font-medium text-white">{mockUser.name}</span>
                            <span className="text-xs text-zinc-400">{mockUser.email}</span>
                        </div>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 z-[100]" align={align} side={side} forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{mockUser.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                            {mockUser.email}
                        </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem asChild>
                        <Link href="/dashboard" className="w-full cursor-pointer">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            <span>Dashboard</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/dashboard/profile" className="w-full cursor-pointer">
                            <User className="mr-2 h-4 w-4" />
                            <span>Profile</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/dashboard/saved" className="w-full cursor-pointer">
                            <CreditCard className="mr-2 h-4 w-4" />
                            <span>Saved Properties</span>
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive cursor-pointer hover:bg-destructive/10">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
