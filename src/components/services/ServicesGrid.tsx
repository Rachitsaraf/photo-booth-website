"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import Image from "next/image"

const photoBoothServices = [
  {
    title: "Selfie Booth",
    description: "Modern, user-friendly, and perfect for capturing high-quality photos with digital filters and instant sharing capabilities. Guests love the simple tap-to-start interface and fun digital props.",
    image: "https://placehold.co/600x400.png",
    hint: "selfie booth"
  },
  {
    title: "Strip Booth",
    description: "Get that classic, nostalgic photo booth feel with customized, take-home photo strips. We design the layout to match your event's theme, creating the perfect party favor for your guests.",
    image: "https://placehold.co/600x400.png",
    hint: "photo strips"
  },
  {
    title: "Magazine Booth",
    description: "Let guests feel like cover stars with a custom-designed magazine cover template. This unique experience places your guests on the front page, creating a memorable and shareable keepsake.",
    image: "https://placehold.co/600x400.png",
    hint: "magazine cover"
  },
  {
    title: "Caricature Booth",
    description: "Photos are instantly transformed into fun and exaggerated digital caricatures. It's a hilarious and artistic twist that provides guests with a one-of-a-kind digital souvenir from your event.",
    image: "https://placehold.co/600x400.png",
    hint: "digital caricature"
  },
  {
    title: "DSLR Booth",
    description: "Achieve superior image quality with our professional-grade DSLR cameras and studio lighting. This booth delivers stunning, high-resolution photos perfect for capturing every detail.",
    image: "https://placehold.co/600x400.png",
    hint: "DSLR camera"
  },
  {
    title: "Word Cloud Photo Booth",
    description: "Guests submit words to form a dynamic, real-time word cloud that is used as a unique photo backdrop. It’s an interactive way to visualize the collective thoughts and feelings of your event.",
    image: "https://placehold.co/600x400.png",
    hint: "word cloud"
  },
  {
    title: "Flipbook Photo Booth",
    description: "We record a short video clip of your guests and then print the frames to create a charming animated flipbook. It's a tangible, interactive memento that brings their poses to life.",
    image: "https://placehold.co/600x400.png",
    hint: "flipbook animation"
  },
  {
    title: "AI PhotoBooth",
    description: "Transform guest photos into different artistic styles or place them in fantastical scenes using cutting-edge AI. This booth offers endless creative possibilities for a truly unique experience.",
    image: "https://placehold.co/600x400.png",
    hint: "AI art"
  },
  {
    title: "Sketch Photo Booth",
    description: "Turn photos into beautiful, hand-drawn-style sketches for an elegant and artistic effect. This booth provides a sophisticated and timeless souvenir for guests to cherish.",
    image: "https://placehold.co/600x400.png",
    hint: "pencil sketch"
  },
  {
    title: "GIF / Boomerang Booth",
    description: "Record short, looping videos that are perfect for capturing the event's energy and sharing online. Boomerangs and GIFs are instantly ready to be posted on social media.",
    image: "https://placehold.co/600x400.png",
    hint: "GIF loop"
  },
]

export default function ServicesGrid() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {photoBoothServices.map((service, index) => (
        <Card key={index} className="flex flex-col text-left overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-card">
          <div className="relative h-56 w-full">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
              data-ai-hint={service.hint}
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
