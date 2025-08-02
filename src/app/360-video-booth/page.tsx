"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Film, Star, PartyPopper, Briefcase, GraduationCap, Cake } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function Video360Page() {
  const perfectForItems = [
    { icon: PartyPopper, text: "Weddings" },
    { icon: Cake, text: "Birthday Parties" },
    { icon: PartyPopper, text: "Engagements & Anniversaries" },
    { icon: Briefcase, text: "Corporate Events & Brand Launches" },
    { icon: GraduationCap, text: "School & College Events" },
    { icon: Star, text: "Any celebration that deserves a little extra sparkle!" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow py-20 md:py-28">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="flex flex-col items-center space-y-8">
            <Link href="/" className="mb-4 self-start">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>

            <div className="text-center space-y-4 animate-fade-in-up">
              <div className="inline-flex items-center justify-center rounded-full bg-primary/10 p-4 mb-4">
                <Film className="h-12 w-12 text-primary-foreground" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
                360 Video Booth – Turn Your Event Into a Star-Studded Experience!
              </h1>
              <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
                Want to add something exciting and unforgettable to your event? Our 360 Video Booth is just what you need! It’s a fun and modern way to capture your special moments and let your guests feel like celebrities.
              </p>
            </div>
            
            <p
              className="max-w-3xl text-center text-lg text-muted-foreground md:text-xl pt-4 animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              With the 360 Video Booth, your guests stand on a platform while a camera smoothly spins around them, recording an awesome slow-motion video from all angles. We add music, special effects, and instant sharing options to make it even more fun. Everyone loves watching and sharing their videos on social media right after they step off the booth!
            </p>

            {/* ==== Updated Image Section for Guest Book Preview ==== */}
            <div className="w-full flex flex-col items-center space-y-8 pt-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <h2 className="text-2xl font-bold font-headline text-center">
                Explore the Video Guest Book Preview
              </h2>
              <div className="w-full flex justify-center">
                <Image
                  src="/images/video-guestbook/guest-book-demo.png"
                  alt="Video Guest Book Demo"
                  width={600}
                  height={400}
                  className="rounded-xl shadow-lg object-contain"
                  priority
                />
              </div>
            </div>
            {/* ==== End Updated Image Section ==== */}

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
              <Card className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">This is perfect for:</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-muted-foreground">
                  {perfectForItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <item.icon className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card className="animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Why choose us?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <Star className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                    <span>Professional setup & friendly staff</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                    <span>High-quality videos with effects & branding options</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                    <span>Instant sharing via QR code, email, or AirDrop</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                    <span>Affordable packages for all types of events</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <p
              className="max-w-3xl text-center text-lg text-muted-foreground md:text-xl pt-8 animate-fade-in-up"
              style={{ animationDelay: '1s' }}
            >
              Whether you’re planning a big wedding or a small birthday party, our 360 Video Booth will be the highlight of your event. It’s not just a video—it’s an experience your guests will talk about long after the event is over!
            </p>

            <Link href="/#contact" className="mt-8">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground animate-fade-in-up"
                style={{ animationDelay: '1.2s' }}
              >
                Book Your 360 Video Booth
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
