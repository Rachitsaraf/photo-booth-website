import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Video, Aperture, Gift } from "lucide-react"

const servicesOverview = [
  {
    icon: Aperture,
    title: "Photo Booths",
    description: "From classic selfies to AI-powered transformations, we offer a wide range of interactive photo booths to entertain your guests."
  },
  {
    icon: Video,
    title: "Video Guestbook",
    description: "Capture heartfelt and hilarious video messages from your guests, creating a dynamic and emotional collection of memories."
  },
  {
    icon: Gift,
    title: "Event Add-ons",
    description: "Elevate your experience with custom backdrops, themed props, guest books, and instant social media sharing stations."
  }
]

export default function Services() {
  return (
    <section id="services" className="w-full py-20 md:py-28 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center space-y-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline">
            Our Services
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            We offer a range of modern and classic photo booth experiences to make your event unforgettable.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {servicesOverview.map((service, index) => (
            <Card key={index} className="flex flex-col text-center items-center overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-card p-6">
              <CardHeader className="p-0">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                   <service.icon className="h-10 w-10 text-primary-foreground" />
                </div>
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow p-0 mt-4">
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/services">
              Explore All Services <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
