
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Video, Aperture, Film, Nfc } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const servicesOverview = [
  {
    icon: Aperture,
    title: "Photo Booth",
    description: "From classic selfies to AI-powered transformations, we offer a wide range of interactive photo booths to entertain your guests.",
    href: "/photo-booth",
  },
  {
    icon: Video,
    title: "Video Guestbook",
    description: "Capture heartfelt and hilarious video messages from your guests, creating a dynamic and emotional collection of memories.",
    href: "/video-guestbook",
  },
  {
    icon: Nfc,
    title: "Xylo Wristband",
    description: "Elevate your event with interactive LED wristbands that sync with music and create an unforgettable, immersive light show.",
    href: "/xylo-wristband",
  },
   {
    icon: Film,
    title: "360 Video Booth",
    description: "Create immersive, slow-motion videos that capture every angle of the action, perfect for sharing on social media.",
    href: "/360-video-booth",
  },
];

const ServiceCardContent = ({ service }: { service: typeof servicesOverview[0] }) => (
    <Card className="flex h-full flex-col items-center justify-center overflow-hidden bg-card p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
      <CardHeader className="p-0 flex flex-col items-center">
        <div className="mb-4 rounded-full bg-primary/10 p-4 transition-transform duration-300 group-hover:scale-110">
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
  );

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center space-y-6 text-center">
            <Link href="/" className="mb-4">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline">
              Our Services
            </h1>
            <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
              Discover the perfect interactive experience for your event. Each of our services offers a unique way to capture memories and entertain your guests.
            </p>
          </div>
           <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {servicesOverview.map((service, index) =>
                <Link key={index} href={service.href} className="flex group">
                  <ServiceCardContent service={service} />
                </Link>
              )}
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
