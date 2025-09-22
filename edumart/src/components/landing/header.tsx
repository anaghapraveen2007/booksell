'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpenCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all',
        scrolled ? 'bg-background/80 shadow-md backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <BookOpenCheck className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-foreground">EduMart</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#problem" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Why EduMart?
          </Link>
          <Link href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Features
          </Link>
          <Link href="#vision" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Our Vision
          </Link>
          <Link href="#impact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Impact
          </Link>
        </nav>
        <Button asChild variant="outline">
          <Link href="#">Login / Sign Up</Link>
        </Button>
      </div>
    </header>
  );
}