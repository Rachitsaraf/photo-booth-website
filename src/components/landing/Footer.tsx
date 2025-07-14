import Link from "next/link"
import { Instagram, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-primary/5">
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <Link href="#" className="flex items-center gap-2" prefetch={false}>
                <Camera className="h-7 w-7 text-primary" />
                <span className="text-xl font-bold font-headline text-primary">Snap Perfect</span>
            </Link>
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Snap Perfect. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="https://www.instagram.com/snap_perfect_weddings?igsh=NDdkYnV5dWM5bHNw" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
