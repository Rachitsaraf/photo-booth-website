import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import Image from "next/image"

/*
AI Image Prompts:
1. Photo Booth: "A modern, sleek wedding photo booth setup with elegant props on a table, against a beautiful floral backdrop. The lighting is soft and inviting. Captured in a realistic, high-resolution photograph."
2. Video Guest Book: "A stylish retro telephone on a chic wooden table next to a neon sign that says 'Leave a message'. The setting is an elegant event space, creating a warm, nostalgic, and modern vibe."
3. Xylo Wristband: "A close-up shot of a crowd at a concert, all wearing colorful, glowing LED wristbands (Xylobands) that are lit up in unison, creating a stunning light show in the dark. The atmosphere is energetic and vibrant."
4. 360 Video Booth: "Guests at a lively party laughing and posing on a circular platform as a camera on a rotating arm captures a dynamic 360-degree video. The background is a celebration with confetti in the air."
*/

const services = [
  {
    image: {
        src: "https://placehold.co/600x400.png",
        alt: "A modern and sleek photo booth setup at a wedding reception.",
        hint: "photo booth wedding"
    },
    title: "Photo Booth",
    description: "Our classic photo booth experience. High-quality prints, fun props, and instant memories for your guests to take home.",
  },
  {
    image: {
        src: "https://placehold.co/600x400.png",
        alt: "A retro telephone used as a video guest book at an event.",
        hint: "video guest book"
    },
    title: "Video Guest Book",
    description: "A unique and modern twist on the traditional guest book. Guests can leave heartfelt video messages for you to cherish forever.",
  },
  {
    image: {
        src: "https://placehold.co/600x400.png",
        alt: "Colorful glowing Xylo wristbands on the arms of a crowd at a concert.",
        hint: "glowing wristbands"
    },
    title: "Xylo Wristband",
    description: "Light up your event with our LED wristbands that sync to music, creating an immersive and unforgettable experience for everyone.",
  },
  {
    image: {
        src: "https://placehold.co/600x400.png",
        alt: "Guests having fun in a 360-degree video booth with confetti.",
        hint: "360 video booth"
    },
    title: "360 Video Booth",
    description: "Capture every angle of the fun. Our 360 booth creates dynamic, slow-motion videos that are perfect for sharing on social media.",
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
            <Card key={index} className="flex flex-col text-left overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-background">
                <Image 
                    src={service.image.src}
                    alt={service.image.alt}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover"
                    data-ai-hint={service.image.hint}
                />
              <CardHeader>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
