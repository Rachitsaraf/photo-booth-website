"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import Image from "next/image"

// Your photo booth service data
const photoBoothServices = [
  {
    title: "Selfie Booth",
    description: "Modern, user-friendly, and perfect for capturing high-quality photos with digital filters and instant sharing capabilities. Guests love the simple tap-to-start interface and fun digital props.",
    image: "/images/services/selfie-booth.jpg",
    hint: "selfie booth"
  },
  {
    title: "Strip Booth",
    description: "Get that classic, nostalgic photo booth feel with customized, take-home photo strips. We design the layout to match your event's theme, creating the perfect party favor for your guests.",
    image: "/images/services/strip-booth.jpg",
    hint: "photo strips"
  },
  {
    title: "Caricature Booth",
    description: "Photos are instantly transformed into fun and exaggerated digital caricatures. It's a hilarious and artistic twist that provides guests with a one-of-a-kind digital souvenir from your event.",
    image: "/images/services/caricature-booth.jpg",
    hint: "digital caricature"
  },
  {
    title: "Magazine Booth",
    description: "Let guests feel like cover stars with a custom-designed magazine cover template. This unique experience places your guests on the front page, creating a memorable and shareable keepsake.",
    image: "/images/services/magazine-booth.jpg",
    hint: "magazine cover"
  },
  {
    title: "DSLR Booth",
    description: "Achieve superior image quality with our professional-grade DSLR cameras and studio lighting. This booth delivers stunning, high-resolution photos perfect for capturing every detail.",
    image: "/images/services/dslr-booth.jpg",
    hint: "DSLR camera"
  },
  {
    title: "Word Cloud Photo Booth",
    description: "Guests submit words to form a dynamic, real-time word cloud that is used as a unique photo backdrop. It’s an interactive way to visualize the collective thoughts and feelings of your event.",
    image: "/images/services/word-cloud-booth.png",
    hint: "word cloud"
  },
  {
    title: "Flipbook Photo Booth",
    description: "We record a short video clip of your guests and then print the frames to create a charming animated flipbook. It's a tangible, interactive memento that brings their poses to life.",
    image: "/images/services/flipbook-booth.png",
    hint: "flipbook animation"
  },
  {
    title: "AI PhotoBooth",
    description: "Transform guest photos into different artistic styles or place them in fantastical scenes using cutting-edge AI. This booth offers endless creative possibilities for a truly unique experience.",
    image: "/images/services/ai-booth.jpg",
    hint: "AI art"
  },
  {
    title: "Sketch Photo Booth",
    description: "Turn photos into beautiful, hand-drawn-style sketches for an elegant and artistic effect. This booth provides a sophisticated and timeless souvenir for guests to cherish.",
    image: "/images/services/sketch-booth.jpg",
    hint: "pencil sketch"
  },
  {
    title: "GIF / Boomerang Booth",
    description: "Record short, looping videos that are perfect for capturing the event's energy and sharing online. Boomerangs and GIFs are instantly ready to be posted on social media.",
    image: "/images/services/gif-booth.jpg",
    hint: "GIF loop"
  },
]

export default function ServicesGrid() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {photoBoothServices.map((service, index) => (
        <Card
          key={index}
          className="flex flex-col text-left overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-card"
        >
          {/* Large, responsive image container */}
          <div className="relative w-full h-64 md:h-80 lg:h-[28rem] bg-gray-100 px-4 pt-4 pb-2 overflow-hidden flex items-center justify-center">
            <Image
              src={service.image}
              alt={service.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-contain rounded-md"
              data-ai-hint={service.hint}
              priority={index < 3}
            />
          </div>
          <div className="flex flex-col flex-grow p-6">
            <CardHeader className="p-0">
              <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow p-0 mt-4">
              <CardDescription className="text-base">
                {service.description}
              </CardDescription>
            </CardContent>
          </div>
        </Card>
      ))}
    </div>
  )
}
