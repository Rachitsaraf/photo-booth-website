"use client"

import * as React from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-background/80 shadow-md backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        {/* Desktop Logo */}
        <Link href="/" className="flex items-center gap-3" prefetch={false} style={{ minHeight: "56px" }}>
          <img
            src="/images/snap-logo.png"
            alt="Snap Perfect Logo"
            className="h-12 w-12 object-contain bg-black rounded-full p-1"
            style={{ display: "block" }}
          />
          <span className="text-2xl font-bold font-headline text-primary-foreground">Snap Perfect</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-primary-foreground"
              prefetch={link.href.startsWith('/') ? true : false}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/#contact">Book Now</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="grid gap-6 p-6">
              {/* Mobile Logo */}
              <div className="flex justify-between items-center">
                <Link href="/" className="flex items-center gap-3" prefetch={false} onClick={closeMobileMenu}>
                  <img
                    src="/images/snap-logo.png"
                    alt="Snap Perfect Logo"
                    className="h-12 w-12 object-contain bg-black rounded-full p-1"
                    style={{ display: "block" }}
                  />
                  <span className="text-xl font-bold font-headline text-primary-foreground">Snap Perfect</span>
                </Link>
                <ThemeToggle />
              </div>

              {/* Mobile Navigation */}
              <nav className="grid gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium transition-colors hover:text-primary-foreground"
                    onClick={closeMobileMenu}
                    prefetch={link.href.startsWith('/') ? true : false}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile Buttons */}
              <div className="mt-4 flex flex-col gap-4">
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={closeMobileMenu}>
                  <Link href="/#contact">Book Now</Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
