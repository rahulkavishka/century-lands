"use client"

import { useEffect, useState } from "react"
import { useInView } from "react-intersection-observer"

const StatItem = ({ end, label, suffix = "+" }: { end: number, label: string, suffix?: string }) => {
    const [count, setCount] = useState(0)
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })

    useEffect(() => {
        if (inView) {
            let start = 0
            const duration = 2000
            const stepTime = Math.abs(Math.floor(duration / end))

            const timer = setInterval(() => {
                start += 1
                setCount(start)
                if (start === end) clearInterval(timer)
            }, stepTime)

            return () => clearInterval(timer)
        }
    }, [inView, end])

    return (
        <div ref={ref} className="text-center p-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {inView ? count : 0}{suffix}
            </div>
            <p className="text-muted-foreground font-medium uppercase tracking-wide text-sm">{label}</p>
        </div>
    )
}

export function StatsSection() {
    return (
        <section className="py-12 px-4 relative">
            <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                <StatItem end={500} label="Properties Sold" />
                <StatItem end={1200} label="Happy Clients" />
                <StatItem end={10} label="Years Experience" />
                <StatItem end={25} label="Locations Covered" />
            </div>
        </section>
    )
}
