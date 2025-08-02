import Link from "next/link"
import Image from "next/image"
import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-primary/5">
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Footer Logo */}
          <Link href="/" className="flex items-center gap-3" prefetch={false}>
            <Image
              src="/images/snap-logo.png"
              alt="Snap Perfect Logo"
              width={48}  // Increased size
              height={48}
              className="h-12 w-12 object-contain bg-black rounded-full p-1"
            />
            <span className="text-xl font-bold font-headline text-primary-foreground">Snap Perfect</span>
          </Link>

          {/* Footer Text */}
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Snap Perfect. All rights reserved.
          </p>

          {/* Instagram Link */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link
                href="https://www.instagram.com/snap_perfect_weddings?igsh=NDdkYnV5dWM5bHNw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
