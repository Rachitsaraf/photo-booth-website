import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { PartyPopper, Camera, Smartphone, Image as ImageIcon } from "lucide-react"

const services = [
  {
    icon: <PartyPopper className="h-10 w-10 text-accent" />,
    title: "360 Photo Booth",
    description: "Capture every angle with our dynamic 360-degree video booth. Perfect for creating shareable, viral-worthy content.",
  },
  {
    icon: <Camera className="h-10 w-10 text-accent" />,
    title: "DSLR Booth",
    description: "High-quality photos with professional lighting and a range of backdrops. Studio-level portraits for your guests.",
  },
  {
    icon: <Smartphone className="h-10 w-10 text-accent" />,
    title: "Selfie Booth",
    description: "A modern, sleek, and user-friendly digital booth. Guests can take photos, GIFs, and boomerangs and share them instantly.",
  },
  {
    icon: <ImageIcon className="h-10 w-10 text-accent" />,
    title: "Custom Backdrops",
    description: "Personalize your event with custom-designed backdrops and props that match your theme perfectly.",
  },
]

export default function Services() {
  return (
    <section id="services" className="w-full py-20 md:py-28 bg-card">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center space-y-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline">
            Our Services
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            We offer a range of photo booth experiences to make your event unforgettable.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-background">
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="mt-4 font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardDescription>{service.description}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
