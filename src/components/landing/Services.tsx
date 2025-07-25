"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Video, Aperture, Radio, Nfc } from "lucide-react"

const servicesOverview = [
  {
    icon: Aperture,
    title: "Photo Booth",
    description: "From classic selfies to AI-powered transformations, we offer a wide range of interactive photo booths to entertain your guests.",
    href: "/services",
  },
  {
    icon: Video,
    title: "Video Guestbook",
    description: "Capture heartfelt and hilarious video messages from your guests, creating a dynamic and emotional collection of memories.",
  },
  {
    icon: Radio,
    title: "360 Video Booth",
    description: "Create immersive, slow-motion videos that capture every angle of the action, perfect for sharing on social media.",
  },
  {
    icon: Nfc,
    title: "Xylo Wristband",
    description: "Elevate your event with interactive LED wristbands that sync with music and create an unforgettable, immersive light show.",
  },
]

const ServiceCardContent = ({ service }: { service: typeof servicesOverview[0] }) => (
  <Card className="flex h-full flex-col items-center overflow-hidden bg-card p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
    <CardHeader className="p-0">
      <div className="mb-4 rounded-full bg-primary/10 p-4">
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
)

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
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {servicesOverview.map((service, index) =>
            service.href ? (
              <Link key={index} href={service.href}>
                <ServiceCardContent service={service} />
              </Link>
            ) : (
              <ServiceCardContent key={index} service={service} />
            )
          )}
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
