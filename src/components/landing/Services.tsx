import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

const services = [
  {
    title: "Selfie Booth",
    description: "Our Selfie Booth offers a sleek, modern, and user-friendly experience. Guests can easily capture high-quality photos, apply fun digital filters, and instantly share their creations via email or social media. It's the perfect solution for any event wanting a simple yet engaging photo attraction.",
  },
  {
    title: "Strip Booth",
    description: "Bring back the classic photo booth feel with our Strip Booth. This service delivers nostalgic, high-quality photo strips that guests can take home as a physical keepsake. Each strip can be customized with your event's branding, making it a timeless memento of your special day.",
  },
  {
    title: "Magazine Booth",
    description: "Let your guests feel like cover stars with our Magazine Booth. We create a custom-designed magazine cover template themed around your event. Guests pose, and we place their photo onto the cover, creating a unique and glamorous souvenir that’s perfect for sharing online.",
  },
  {
    title: "Caricature Booth",
    description: "Combine art and technology with our Caricature Booth. Guests have their photos instantly transformed into fun and exaggerated digital caricatures. It's a unique and entertaining experience that provides a one-of-a-kind, personalized party favor for everyone to enjoy.",
  },
  {
    title: "DSLR Booth",
    description: "For those who demand superior image quality, our DSLR Booth is the ultimate choice. Using professional-grade DSLR cameras and studio lighting, we capture stunning, high-resolution photos. This premium option ensures every shot is picture-perfect and ready for printing.",
  },
  {
    title: "Word Cloud Photo Booth",
    description: "Engage your guests with our interactive Word Cloud Photo Booth. Attendees can submit words or phrases related to your event, which then form a dynamic, artistic word cloud. This image can be used as a unique backdrop or overlay for their photos, creating a truly collaborative keepsake.",
  },
  {
    title: "Flipbook Photo Booth",
    description: "Create a moving memory with our Flipbook Photo Booth. We record a short video clip of your guests in action and then print the frames into a small book. When flipped, the book creates a charming animation, offering a fun, interactive memento that guests will love.",
  },
  {
    title: "AI PhotoBooth",
    description: "Step into the future with our AI PhotoBooth. Using advanced artificial intelligence, this booth can transform guest photos into different artistic styles, place them in fantastical scenes, or even swap backgrounds in real-time. It's an innovative experience that will leave everyone amazed.",
  },
  {
    title: "Sketch Photo Booth",
    description: "Turn your guests' photos into beautiful, hand-drawn-style sketches with our Sketch Photo Booth. This unique service uses digital filters to create an elegant and artistic effect, offering a sophisticated alternative to traditional photos. The results are timeless and perfect for any event.",
  },
  {
    title: "GIF / Boomerang Booth",
    description: "Capture the energy of your event with our GIF and Boomerang Booth. Guests can record short, looping videos that are perfect for sharing on social media. With fun props and dynamic action, this booth creates lively, shareable content that keeps the fun going long after the event ends.",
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
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col text-left overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-background p-4">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
