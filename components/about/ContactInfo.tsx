import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactInfo() {
    const phoneNumber = "+94701234567" // Placeholder based on request
    const email = "centurylandshomes@gmail.com"
    const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1979.7915951806307!2d80.6366059!3d7.2931215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae366266498d9b5%3A0x6b4431780447155e!2sKotugodella%20St%2C%20Kandy!5e0!3m2!1sen!2slk!4v1707043200000!5m2!1sen!2slk"

    return (
        <section className="pt-4 pb-4 px-4 md:px-8 bg-muted/20">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">

                {/* Contact Details */}
                <div className="space-y-8">
                    <div>
                        <span className="text-secondary font-bold text-sm tracking-uppercase mb-2 block">GET IN TOUCH</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Visit Our Office</h2>
                        <p className="text-muted-foreground">We'd love to meet you in person. Drop by our Kandy office for a cup of tea and a chat about your property needs.</p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <MapPin className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground">Address</h3>
                                <p className="text-muted-foreground mt-1">
                                    135/3/10, 3rd Floor, Nabeesha Complex,<br />
                                    Kotugodalla Street, Kandy
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Phone className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground">Phone</h3>
                                <div className="text-muted-foreground mt-1 space-y-1">
                                    <p>081 220 5431</p>
                                    <p>077 722 0224</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Mail className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground">Email</h3>
                                <p className="text-muted-foreground mt-1">{email}</p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Clock className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground">Opening Hours</h3>
                                <p className="text-muted-foreground mt-1">
                                    Mon - Fri: 9:00 AM - 5:00 PM<br />
                                    Sat: 9:00 AM - 1:00 PM
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map Embed */}
                <div className="relative h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-xl border border-border/20">
                    <iframe
                        src={mapSrc}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0"
                    />
                </div>
            </div>
        </section>
    )
}
