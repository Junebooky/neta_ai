import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-border bg-background">
      <Link href="/" className="flex items-center gap-2">
        <div className="relative h-8 w-32">
          <Image src="/logo.png" alt="TypeToon" fill className="object-contain object-left" />
        </div>
      </Link>
      <div className="flex items-center gap-6">
        <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
          Home
        </Link>
        <Link href="/studio" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
          Studio
        </Link>
        <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
          Dashboard
        </Link>
        <Button>Get Started</Button>
      </div>
    </nav>
  );
}
