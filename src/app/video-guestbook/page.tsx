import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Video, PartyPopper } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function VideoGuestbookPage() {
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
                    <Video className="h-12 w-12 text-primary-foreground" />
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
                Make Your Wedding Even More Special with Our Video Guest Book!
                </h1>
                <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
                Capture the love and blessings from all your guests in a unique and unforgettable way! With our Video Guest Book, your wedding will be filled with cherished messages that you can treasure forever.
                </p>
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
                <Card className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">How It Works</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-muted-foreground text-base">
                       <ol className="list-decimal list-inside space-y-2">
                            <li>Guests can record personal audio and video messages with their heartfelt congratulations and best wishes for the bride and groom.</li>
                            <li>These messages will be saved in a digital format for the couple to listen and watch anytime.</li>
                            <li>No more traditional pen-and-paper guest books. It's a fun, modern way to make memories that last a lifetime.</li>
                       </ol>
                    </CardContent>
                </Card>
                <Card className="animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-2"><PartyPopper className="h-6 w-6"/>Perfect for All Events</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-base">
                        While it’s perfect for weddings & Carnival, it’s also great for other special occasions like anniversaries, birthdays, and family gatherings.
                        </p>
                    </CardContent>
                </Card>
            </div>
             <Link href="/#contact" className="mt-8">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground animate-fade-in-up" style={{animationDelay: '0.6s'}}>
                    Book Your Video Guest Book
                </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
