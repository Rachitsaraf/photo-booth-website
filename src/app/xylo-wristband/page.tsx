
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Music, Zap, Lightbulb, Star } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function XyloWristbandPage() {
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
                <Music className="h-12 w-12 text-primary-foreground" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
                Welcome to XYLO Wristbands – Where Music Meets Style
              </h1>
              <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
                Our NTH Bands are not just stylish – they light up with music! These smart wristbands glow and change colors in sync with the beats, creating an unforgettable vibe at any event.
              </p>
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
              <Card className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl flex items-center gap-2"><Zap className="h-6 w-6" />An Unforgettable Vibe</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground text-base">
                  <p>
                    Whether it's a concert, party, wedding, DJ night, or after-party, our wristbands create a magical atmosphere with glowing lights that sync perfectly. These bands can easily be synced through a wireless controller to match your event’s mood, lighting theme, or energy.
                  </p>
                </CardContent>
              </Card>
              <Card className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl flex items-center gap-2"><Lightbulb className="h-6 w-6" />Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground text-base">
                    <li className="flex items-start"><Star className="h-5 w-5 mr-2 mt-1 text-accent flex-shrink-0" /><span>Sync with music beats or control manually</span></li>
                    <li className="flex items-start"><Star className="h-5 w-5 mr-2 mt-1 text-accent flex-shrink-0" /><span>Multi-color LED lighting</span></li>
                    <li className="flex items-start"><Star className="h-5 w-5 mr-2 mt-1 text-accent flex-shrink-0" /><span>Customizable with names, logos, or messages</span></li>
                    <li className="flex items-start"><Star className="h-5 w-5 mr-2 mt-1 text-accent flex-shrink-0" /><span>Soft, lightweight & comfortable for long wear</span></li>
                  </ul>
                </CardContent>
              </Card>
            </div>
            
            <p className="max-w-3xl text-center text-lg text-muted-foreground md:text-xl pt-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              Make your moments unforgettable – with XYLO, the band that moves with the music.
            </p>

            <Link href="/#contact" className="mt-8">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                Book XYLO Wristbands Now
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
