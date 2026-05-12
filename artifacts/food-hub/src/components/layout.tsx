import React from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu as MenuIcon, UtensilsCrossed, CalendarDays, MapPin, Info } from "lucide-react";
import { useCart } from "../lib/cart";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { href: "/", label: "Home", icon: UtensilsCrossed },
    { href: "/menu", label: "Menu", icon: MenuIcon },
    { href: "/book", label: "Book a Table", icon: CalendarDays },
    { href: "/location", label: "Location", icon: MapPin },
    { href: "/about", label: "About Us", icon: Info },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-secondary selection:text-secondary-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6 md:gap-10">
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-serif text-2xl font-bold text-primary">Food Hub</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === link.href ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/order" className="relative group">
              <Button variant="ghost" size="icon" className="relative rounded-full">
                <ShoppingBag className="h-5 w-5 text-primary group-hover:text-primary/80 transition-colors" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-secondary text-secondary-foreground text-xs flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
                <span className="sr-only">Cart</span>
              </Button>
            </Link>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden rounded-full">
                  <MenuIcon className="h-5 w-5 text-primary" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 text-lg font-medium px-4 py-2 rounded-md transition-colors ${
                        location === link.href
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted text-foreground"
                      }`}
                    >
                      <link.icon className="h-5 w-5" />
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-primary text-primary-foreground py-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-secondary">Food Hub</h3>
              <p className="text-primary-foreground/80 max-w-sm mx-auto md:mx-0">
                Authentic Bangladeshi cuisine serving warmth and tradition in every bite.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/menu" className="text-primary-foreground/80 hover:text-secondary transition-colors">Menu</Link>
                </li>
                <li>
                  <Link href="/book" className="text-primary-foreground/80 hover:text-secondary transition-colors">Book a Table</Link>
                </li>
                <li>
                  <Link href="/location" className="text-primary-foreground/80 hover:text-secondary transition-colors">Location & Hours</Link>
                </li>
                <li>
                  <Link href="/about" className="text-primary-foreground/80 hover:text-secondary transition-colors">About Us</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Visit Us</h4>
              <p className="text-primary-foreground/80 mb-2">123 Taste Avenue, Gulshan</p>
              <p className="text-primary-foreground/80 mb-2">Dhaka 1212, Bangladesh</p>
              <p className="text-primary-foreground/80 mb-2">+880 123 456 7890</p>
              <p className="text-primary-foreground/80">hello@foodhub.com</p>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60 text-sm">
            &copy; {new Date().getFullYear()} Food Hub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
