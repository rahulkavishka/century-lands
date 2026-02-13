"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Eye, EyeOff, ChevronLeft, ChevronRight, ArrowLeft, Phone, User } from "lucide-react"
import Link from "next/link"
import NextImage from "next/image"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { BackgroundDecor } from "@/components/BackgroundDecor"

/* ─── testimonials data ─── */
const testimonials = [
    {
        quote: "Century Lands helped us find our dream home in Colombo. Their professionalism and attention to detail made the entire process seamless.",
        name: "Kasun Perera",
        title: "Homeowner",
        subtitle: "Colombo 07",
    },
    {
        quote: "From plot selection to documentation, the team guided us through every step. We couldn't have asked for a better experience.",
        name: "Nishadi Fernando",
        title: "Property Investor",
        subtitle: "Negombo",
    },
    {
        quote: "Their market knowledge is unparalleled. We secured a prime commercial property well within our budget thanks to their expert negotiation.",
        name: "Ravi Jayawardena",
        title: "Business Owner",
        subtitle: "Kandy",
    },
]

/* ─── Google SVG icon (shared) ─── */
function GoogleIcon() {
    return (
        <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
    )
}

export default function LoginPage() {
    /* ── tab state ── */
    const [activeTab, setActiveTab] = useState<"login" | "signup">("login")

    /* ── login form state ── */
    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    /* ── sign-up form state ── */
    const [signupName, setSignupName] = useState("")
    const [signupEmail, setSignupEmail] = useState("")
    const [signupPhone, setSignupPhone] = useState("")
    const [signupPassword, setSignupPassword] = useState("")
    const [signupConfirm, setSignupConfirm] = useState("")
    const [showSignupPassword, setShowSignupPassword] = useState(false)
    const [showSignupConfirm, setShowSignupConfirm] = useState(false)

    /* ── testimonial state ── */
    const [activeTestimonial, setActiveTestimonial] = useState(0)

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Login attempt:", { email, password })
    }

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Signup attempt:", { signupName, signupEmail, signupPhone, signupPassword, signupConfirm })
    }

    const nextTestimonial = () =>
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    const prevTestimonial = () =>
        setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)

    const current = testimonials[activeTestimonial]

    /* ─── Shared Tab Bar ─── */
    const TabBar = () => (
        <div className="flex border-b border-border/50 mb-6">
            <button
                type="button"
                onClick={() => setActiveTab("signup")}
                className={`flex-1 pb-3 text-sm font-semibold transition-colors relative ${activeTab === "signup"
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
            >
                Sign up
                {activeTab === "signup" && (
                    <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
            </button>
            <button
                type="button"
                onClick={() => setActiveTab("login")}
                className={`flex-1 pb-3 text-sm font-semibold transition-colors relative ${activeTab === "login"
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
            >
                Log in
                {activeTab === "login" && (
                    <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
            </button>
        </div>
    )

    /* ─── Image Panel (reused for both tabs) ─── */
    const ImagePanel = () => (
        <div className="hidden lg:block w-1/2 relative overflow-hidden">
            <NextImage src="/mock/12.jpg" alt="Premium property showcase" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/30 to-transparent" />
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#F5C518] via-[#C5A028]/60 to-transparent" />

            {/* Testimonial overlay */}
            <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute bottom-0 left-0 right-0 p-10 xl:p-14"
            >
                <p className="text-white/95 text-xl xl:text-2xl font-semibold leading-relaxed italic mb-6">
                    &ldquo;{current.quote}&rdquo;
                </p>
                <div className="flex items-end justify-between">
                    <div>
                        <p className="text-white font-bold text-base">{current.name}</p>
                        <p className="text-[#F5C518] font-medium text-sm">{current.title}</p>
                        <p className="text-white/60 text-sm">{current.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={prevTestimonial} className="h-10 w-10 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-[#F5C518] hover:bg-white/5 transition-all duration-300" aria-label="Previous testimonial">
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button onClick={nextTestimonial} className="h-10 w-10 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-[#F5C518] hover:bg-white/5 transition-all duration-300" aria-label="Next testimonial">
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>
                <div className="flex gap-2 mt-5">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveTestimonial(i)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${i === activeTestimonial ? "w-8 bg-[#F5C518]" : "w-3 bg-white/30 hover:bg-white/50"}`}
                            aria-label={`Go to testimonial ${i + 1}`}
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    )

    /* ─── Login Form Panel ─── */
    const LoginForm = () => (
        <div className="w-full lg:w-1/2 flex flex-col justify-between items-center px-8 sm:px-12 md:px-20 lg:px-16 xl:px-24 py-10 bg-white/80 backdrop-blur-xl relative">
            {/* Back to Home */}
            <div className="absolute top-8 left-8">
                <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors group">
                    <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    Back to Home
                </Link>
            </div>

            <motion.div
                key="login-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full max-w-sm mx-auto mt-20"
            >
                <h1 className="text-3xl font-bold text-primary mb-2">Welcome</h1>
                <p className="text-muted-foreground text-sm mb-6">Please enter your details to login.</p>

                <TabBar />

                <form onSubmit={handleLogin} className="space-y-5">
                    {/* Email */}
                    <div className="space-y-1.5">
                        <Label htmlFor="login-email" className="text-sm font-medium text-foreground">Email</Label>
                        <Input id="login-email" type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 rounded-lg border-border/70 bg-white focus:border-primary focus:ring-primary/20" required />
                    </div>

                    {/* Password */}
                    <div className="space-y-1.5">
                        <Label htmlFor="login-password" className="text-sm font-medium text-foreground">Password</Label>
                        <div className="relative">
                            <Input id="login-password" type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 pr-10 rounded-lg border-border/70 bg-white focus:border-primary focus:ring-primary/20" required />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" aria-label={showPassword ? "Hide password" : "Show password"}>
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Remember / Forgot */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Checkbox id="remember" className="border-border/70 data-[state=checked]:bg-secondary data-[state=checked]:border-secondary" />
                            <Label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer select-none">Remember for 30 days</Label>
                        </div>
                        <Link href="#" className="text-sm font-semibold text-secondary hover:text-primary transition-colors">Forgot password</Link>
                    </div>

                    {/* Sign In */}
                    <Button type="submit" className="w-full h-11 text-sm font-bold rounded-lg bg-secondary text-white shadow-md hover:shadow-lg hover:text-primary hover:bg-[#FBBC05] active:scale-[0.98] transition-all duration-300 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <span className="relative z-10">Sign in</span>
                    </Button>

                    {/* Google */}
                    <Button type="button" variant="outline" className="w-full h-11 rounded-lg border-border/70 bg-white hover:bg-gray-50 hover:shadow-sm transition-all duration-300 flex items-center justify-center gap-2.5 text-sm font-semibold text-foreground">
                        <GoogleIcon />
                        Sign in with Google
                    </Button>
                </form>

                <p className="text-center text-sm text-muted-foreground mt-8">
                    Don&apos;t have an account?{" "}
                    <button type="button" onClick={() => setActiveTab("signup")} className="font-semibold text-secondary hover:text-primary transition-colors">
                        Sign up
                    </button>
                </p>
            </motion.div>

            <p className="text-xs text-muted-foreground mt-12 lg:mt-0">&copy; Century Lands &amp; Homes {new Date().getFullYear()}</p>
        </div>
    )

    /* ─── Signup Form Panel ─── */
    const SignupForm = () => (
        <div className="w-full lg:w-1/2 flex flex-col justify-between items-center px-8 sm:px-12 md:px-20 lg:px-16 xl:px-24 py-10 bg-white/80 backdrop-blur-xl relative">
            {/* Back to Home */}
            <div className="absolute top-8 right-8">
                <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors group">
                    <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    Back to Home
                </Link>
            </div>

            <motion.div
                key="signup-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full max-w-sm mx-auto"
            >
                <h1 className="text-3xl font-bold text-primary mb-2">Create Account</h1>
                <p className="text-muted-foreground text-sm mb-6">Join Century Lands &amp; Homes today.</p>

                <TabBar />

                <form onSubmit={handleSignup} className="space-y-4">
                    {/* Name */}
                    <div className="space-y-1">
                        <Label htmlFor="signup-name" className="text-sm font-medium text-foreground">Full Name</Label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="signup-name" type="text" placeholder="John Doe" value={signupName} onChange={(e) => setSignupName(e.target.value)} className="h-11 pl-10 rounded-lg border-border/70 bg-white focus:border-primary focus:ring-primary/20" required />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                        <Label htmlFor="signup-email" className="text-sm font-medium text-foreground">Email</Label>
                        <Input id="signup-email" type="email" placeholder="you@example.com" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} className="h-11 rounded-lg border-border/70 bg-white focus:border-primary focus:ring-primary/20" required />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1">
                        <Label htmlFor="signup-phone" className="text-sm font-medium text-foreground">Phone Number</Label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="signup-phone" type="tel" placeholder="+94 7X XXX XXXX" value={signupPhone} onChange={(e) => setSignupPhone(e.target.value)} className="h-11 pl-10 rounded-lg border-border/70 bg-white focus:border-primary focus:ring-primary/20" required />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="space-y-1">
                        <Label htmlFor="signup-password" className="text-sm font-medium text-foreground">Password</Label>
                        <div className="relative">
                            <Input id="signup-password" type={showSignupPassword ? "text" : "password"} placeholder="••••••••" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} className="h-11 pr-10 rounded-lg border-border/70 bg-white focus:border-primary focus:ring-primary/20" required />
                            <button type="button" onClick={() => setShowSignupPassword(!showSignupPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" aria-label={showSignupPassword ? "Hide password" : "Show password"}>
                                {showSignupPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password 
                    <div className="space-y-1.5">
                        <Label htmlFor="signup-confirm" className="text-sm font-medium text-foreground">Confirm Password</Label>
                        <div className="relative">
                            <Input id="signup-confirm" type={showSignupConfirm ? "text" : "password"} placeholder="••••••••" value={signupConfirm} onChange={(e) => setSignupConfirm(e.target.value)} className="h-11 pr-10 rounded-lg border-border/70 bg-white focus:border-primary focus:ring-primary/20" required />
                            <button type="button" onClick={() => setShowSignupConfirm(!showSignupConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" aria-label={showSignupConfirm ? "Hide password" : "Show password"}>
                                {showSignupConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                        <p className="text-xs text-muted-foreground">Must contain one special character</p>
                        <p className="text-xs text-muted-foreground">Must be at least 8 characters</p>
                    </div>*/}

                    {/* Sign Up */}
                    <Button type="submit" className="w-full h-11 text-sm font-bold rounded-lg bg-secondary text-white shadow-md hover:shadow-lg hover:text-primary hover:bg-[#FBBC05] active:scale-[0.98] transition-all duration-300 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <span className="relative z-10">Sign up</span>
                    </Button>

                    {/* Google */}
                    <Button type="button" variant="outline" className="w-full h-11 rounded-lg border-border/70 bg-white hover:bg-gray-50 hover:shadow-sm transition-all duration-300 flex items-center justify-center gap-2.5 text-sm font-semibold text-foreground">
                        <GoogleIcon />
                        Sign up with Google
                    </Button>
                </form>

                <p className="text-center text-sm text-muted-foreground mt-6">
                    Already have an account?{" "}
                    <button type="button" onClick={() => setActiveTab("login")} className="font-semibold text-secondary hover:text-primary transition-colors">
                        Log in
                    </button>
                </p>
            </motion.div>

            <p className="text-xs text-muted-foreground mt-12 lg:mt-0">&copy; Century Lands &amp; Homes {new Date().getFullYear()}</p>
        </div>
    )

    /* ═══════════════════════════════════════════════════════
       LAYOUT: Login  → Form LEFT  | Image RIGHT
                Signup → Image LEFT | Form RIGHT
       ═══════════════════════════════════════════════════════ */
    return (
        <AnimatePresence mode="wait">
            {activeTab === "login" ? (
                <motion.div key="login-layout" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="min-h-screen flex flex-col lg:flex-row relative">
                    <BackgroundDecor />
                    <LoginForm />
                    <ImagePanel />
                </motion.div>
            ) : (
                <motion.div key="signup-layout" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="min-h-screen flex flex-col lg:flex-row relative">
                    <BackgroundDecor />
                    <ImagePanel />
                    <SignupForm />
                </motion.div>
            )}
        </AnimatePresence>
    )
}
