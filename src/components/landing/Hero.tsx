import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section id="home" className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col items-start space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Capture Unforgettable Moments
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
              Premium photo booth experiences for any event. We bring the fun, you make the memories. Perfect for weddings, corporate events, and parties.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/#contact">Book Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services">Our Services</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/images/Gemini_Generated_Image_2trame2trame2tra.png"
              alt="Event"
              width={800}
              height={600}
              className="rounded-xl shadow-2xl object-cover"
              style={{ maxWidth: "100%", height: "auto" }}
              priority
            />
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-xl bg-primary/10 dark:bg-primary"></div>
          </div>
        </div>
      </div>
    </section>
  )
}