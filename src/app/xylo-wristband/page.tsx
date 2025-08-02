"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Music } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

export default function XyloWristbandPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />

      <main className="flex-grow py-20 md:py-28">
        <div className="container mx-auto max-w-6xl px-4 space-y-16">

          {/* Back Button */}
          <div>
            <Link href="/" className="inline-block">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Hero Section */}
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center rounded-full bg-primary/10 p-4">
              <Music className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight font-headline">
              Light Up the Night with XYLO Wristbands
            </h1>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto">
              Our XYLO wristbands synchronize with music to create a stunning, immersive atmosphere at your events.
            </p>
          </div>

          {/* XYLO Image */}
          <div className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/xylo-band.png"
              alt="XYLO Wristband Glowing"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Features */}
          <section className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-muted rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">Music-Synced Lighting</h3>
              <p className="text-muted-foreground">
                Watch your guests light up the room with wristbands that pulse to the beat of the music.
              </p>
            </div>
            <div className="p-6 bg-muted rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">Wireless & Reusable</h3>
              <p className="text-muted-foreground">
                Fully wireless technology makes setup easy. Reuse them across multiple events!
              </p>
            </div>
            <div className="p-6 bg-muted rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">Perfect for Any Event</h3>
              <p className="text-muted-foreground">
                Ideal for weddings, concerts, corporate functions, birthdays, and more.
              </p>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center space-y-6">
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to wow your guests? Add the XYLO experience to your next event.
            </p>
            <Link href="/#contact">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
