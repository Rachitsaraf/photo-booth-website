"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Priya & Rohan Sharma",
    event: "Wedding",
    avatar: "PS",
    image: "https://placehold.co/100x100.png",
    hint: "happy couple",
    quote: "Snap Perfect was the highlight of our wedding! Our guests couldn't get enough of the 360 booth. The team was professional and so much fun. Highly recommended!",
  },
  {
    name: "Arjun Singh",
    event: "Corporate Event",
    avatar: "AS",
    image: "https://placehold.co/100x100.png",
    hint: "corporate professional",
    quote: "We hired Snap Perfect for our annual company party, and it was a huge hit. The quality of the photos was amazing, and it was a great team-building activity.",
  },
  {
    name: "Meera Iyer",
    event: "Birthday Party",
    avatar: "MI",
    image: "https://placehold.co/100x100.png",
    hint: "smiling woman",
    quote: "The selfie booth was perfect for my 30th birthday. It was so easy to use, and everyone loved the instant digital shares. The custom props were a fantastic touch!",
  },
  {
    name: "Aman Joshi",
    event: "Sangeet Ceremony",
    avatar: "AJ",
    image: "https://placehold.co/100x100.png",
    hint: "man smiling",
    quote: "Absolutely fantastic service! The DSLR booth photos were stunning, and the team made everyone feel comfortable. It added so much joy to our sangeet ceremony.",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-28 bg-card">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center space-y-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline">
            What Our Clients Say
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            We're proud to have created countless smiles and lasting memories.
          </p>
        </div>
        <Carousel
          opts={{ align: "start", loop: true }}
          className="mt-12 w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-4">
                  <Card className="h-full bg-background">
                    <CardContent className="flex flex-col h-full items-center justify-center p-6 text-center">
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic mb-4">"{testimonial.quote}"</p>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.event}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  )
}
