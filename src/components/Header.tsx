
'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

export default function Header() {
  const navLinks = [
    { href: '/', label: 'Início' },
    { href: '#sobre', label: 'Sobre Mim' },
    { href: '#servicos', label: 'Especialidades' },
    { href: '#metodo-padovan', label: 'Método Padovan' },
    { href: '#trabalhos', label: 'Meus Trabalhos' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col group">
          <span className="font-headline text-xl md:text-2xl font-bold tracking-tight text-primary leading-none group-hover:text-accent transition-colors">
            Dra. Débora Duarte
          </span>
          <span className="text-[10px] uppercase tracking-widest font-bold text-accent">
            Fonoaudiologia Infantil
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.label} 
              href={link.href} 
              className="text-sm font-semibold hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-accent after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary">
                <Menu className="w-6 h-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] rounded-l-[2rem]">
              <SheetHeader className="text-left mb-8">
                <SheetTitle className="font-headline text-2xl text-primary">Navegação</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link 
                    key={link.label} 
                    href={link.href} 
                    className="text-lg font-bold text-primary hover:text-accent transition-colors py-2 border-b border-muted"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
