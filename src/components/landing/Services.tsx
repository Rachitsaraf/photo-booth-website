import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

const services = [
  {
    title: "Photo Booth",
    description: "Capture fun and memorable moments for your guests with our classic photo booth experience. We provide a fantastic selection of props and backdrops, and your guests will love getting high-quality instant prints to take home. Plus, with digital sharing options, the memories can be shared online straight from the event.",
  },
  {
    title: "Video Guest Book",
    description: "Move beyond the traditional guest book with our unique video guest book. Guests can leave heartfelt, personal video messages, creating a dynamic and emotional collection of memories. It's a modern and interactive way to capture the voices and personalities of your loved ones for you to cherish forever.",
  },
  {
    title: "Xylo Wristband",
    description: "Streamline your event with our innovative Xylo Wristbands. These smart wristbands can be used for seamless event access, cashless payments, and personalized guest interactions. They provide a modern and efficient way to manage your event while enhancing the overall guest experience with a touch of tech-forward convenience.",
  },
  {
    title: "360 Video Booth",
    description: "Step into the future of event entertainment with our 360 Video Booth. This immersive experience captures dynamic, slow-motion videos from every angle. It's a showstopper that gets everyone excited to participate, and the shareable video clips are perfect for creating a buzz on social media, making your event truly unforgettable.",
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
            We offer a range of photo and video experiences to make your event unforgettable.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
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
