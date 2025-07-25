import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

const photoBoothServices = [
  {
    title: "Selfie Booth",
    description: "Modern, user-friendly, and perfect for capturing high-quality photos with digital filters and instant sharing.",
  },
  {
    title: "Strip Booth",
    description: "Get that classic, nostalgic photo booth feel with customized, take-home photo strips.",
  },
  {
    title: "Magazine Booth",
    description: "Let guests feel like cover stars with a custom-designed magazine cover template.",
  },
  {
    title: "Caricature Booth",
    description: "Photos are instantly transformed into fun and exaggerated digital caricatures.",
  },
  {
    title: "DSLR Booth",
    description: "Superior image quality with professional-grade DSLR cameras and studio lighting.",
  },
  {
    title: "Word Cloud Photo Booth",
    description: "Guests submit words to form a dynamic word cloud, used as a unique photo backdrop.",
  },
  {
    title: "Flipbook Photo Booth",
    description: "We record a short video and print the frames into a charming animated flipbook.",
  },
  {
    title: "AI PhotoBooth",
    description: "Transform guest photos into different artistic styles or place them in fantastical scenes.",
  },
  {
    title: "Sketch Photo Booth",
    description: "Turn photos into beautiful, hand-drawn-style sketches for an elegant, artistic effect.",
  },
  {
    title: "GIF / Boomerang Booth",
    description: "Record short, looping videos that are perfect for capturing the event's energy and sharing online.",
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
            We offer a range of modern and classic photo booth experiences to make your event unforgettable.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
            {/* Main Service Card for Photo Booths */}
            <Card className="flex flex-col text-left overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-background p-4 lg:col-span-3">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Photo Booth Services</CardTitle>
                <CardDescription>
                    Explore our wide variety of interactive and high-quality photo booths, each offering a unique experience for your guests.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                    {photoBoothServices.map((service, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold">{service.title}</h3>
                                <p className="text-sm text-muted-foreground">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Side Cards for Other Services */}
            <div className="lg:col-span-2 flex flex-col gap-8">
                <Card className="flex flex-col text-left overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-background p-4 flex-grow">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Video Guestbook</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <CardDescription className="text-base">
                            Capture heartfelt and hilarious messages from your guests. Our Video Guestbook allows friends and family to record personal video messages, creating a dynamic and emotional collection of memories you can cherish forever.
                        </CardDescription>
                    </CardContent>
                </Card>
                <Card className="flex flex-col text-left overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-background p-4 flex-grow">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Event Add-ons</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <CardDescription className="text-base">
                            Elevate your event with our premium add-ons. We offer custom backdrops, themed prop collections, guest books, and instant social media sharing stations to perfectly match your event's style and create a truly personalized experience.
                        </CardDescription>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </section>
  )
}
