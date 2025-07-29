
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import ServicesGrid from "@/components/services/ServicesGrid";

export default function PhotoBoothPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center space-y-6 text-center">
            <Link href="/services" className="mb-4">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Services
              </Button>
            </Link>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline">
              Our Photo Booth Services
            </h1>
            <p className="max-w-3xl text-lg text-muted-foreground md:text-xl">
              Discover the perfect interactive experience for your event. Each of our photo booths offers a unique way to capture memories and entertain your guests.
            </p>
          </div>
          <ServicesGrid />
        </div>
      </main>
      <Footer />
    </div>
  );
}
