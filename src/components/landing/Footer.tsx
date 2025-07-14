import Link from "next/link"
import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

function LogoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M20.6213 9.93921L14.0607 9.93921" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9.93933 3.37868V9.93924" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3.37868 14.0608H9.93924" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14.0607 20.6213L14.0607 14.0608" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6.10051 6.10051L10.6421 10.6421" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13.3579 13.3579L17.8995 17.8995" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}


export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-primary/5">
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <Link href="#" className="flex items-center gap-2" prefetch={false}>
                <LogoIcon className="h-7 w-auto text-primary-foreground" />
                <span className="text-xl font-bold font-headline text-primary-foreground">Snap Perfect</span>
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
