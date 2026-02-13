import { Navbar } from "@/components/Navbar"
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar"
import { BackgroundDecor } from "@/components/BackgroundDecor"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex flex-col font-sans text-foreground">
            {/* Navbar is persistent at the top */}
            <Navbar forceScrolled />
            <BackgroundDecor />

            <div className="flex flex-1 container mx-auto px-4 sm:px-2 lg:px-2 max-w-9xl pt-24 lg:pt-28 pb-8 gap-8">
                {/* Sidebar - hidden on mobile, visible on desktop */}
                <DashboardSidebar />

                {/* Main Content Area */}
                <main className="flex-1 w-full min-w-0">
                    {children}
                </main>
            </div>
        </div>
    )
}
