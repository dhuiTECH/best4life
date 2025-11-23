'use client';

import Image from "next/image"; // <--- 1. Added Import
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "../assets/Best4Life_logo.png"; // <--- 2. Fixed Path

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const navLinks = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Communities",
      path: "/communities",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];
  const isActive = (path: string) => pathname === path;
  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-soft" : "bg-transparent",
      )}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            {/* <--- 3. Swapped img for Image */}
            <Image
              src={logo}
              alt="Best4Life"
              className="h-32 w-auto transition-transform duration-300 hover:scale-105 drop-shadow-lg"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-colors duration-300 link-underline",
                  isActive(link.path)
                    ? "text-primary"
                    : isScrolled
                      ? "text-foreground hover:text-primary"
                      : "text-primary/70 hover:text-primary",
                )}
              >
                {link.name}
              </Link>
            ))}
            <Button variant="accent" size="default" asChild>
              <Link href="/contact">​Call Us Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className={cn("h-6 w-6", isScrolled ? "text-primary" : "text-white")} />
            ) : (
              <Menu className={cn("h-6 w-6", isScrolled ? "text-primary" : "text-white")} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-elegant animate-fade-in">
            <div className="flex flex-col space-y-1 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "text-sm font-medium tracking-wide uppercase py-3 px-4 rounded-md transition-colors",
                    isActive(link.path) ? "bg-muted text-primary" : "text-foreground hover:bg-muted/50",
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Button variant="accent" size="lg" className="mt-4 w-full" asChild>
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  Schedule a Visit
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navigation;