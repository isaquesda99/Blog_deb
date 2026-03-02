
'use client';

import { useState, useEffect } from 'react';
import { Instagram } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-muted text-foreground py-16 md:py-20 border-t">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 items-start">
          <div className="col-span-1 text-center sm:text-left">
            <h2 className="font-headline text-2xl font-bold text-primary mb-6">Dra. Débora Duarte</h2>
            <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xs mx-auto sm:mx-0">
              Especialista em fonoaudiologia infantil humanizada, transformando o desenvolvimento da comunicação através do brincar.
            </p>
          </div>
          
          <div className="flex flex-col gap-4 text-center sm:text-left">
            <h3 className="font-bold text-primary uppercase tracking-widest text-xs">Acesso Rápido</h3>
            <div className="flex flex-col gap-3">
              <Link href="/#sobre" className="text-sm text-muted-foreground hover:text-primary transition-colors">Sobre Mim</Link>
              <Link href="/#servicos" className="text-sm text-muted-foreground hover:text-primary transition-colors">Especialidades</Link>
              <Link href="/#metodo-padovan" className="text-sm text-muted-foreground hover:text-primary transition-colors">Método Padovan</Link>
              <Link href="/#trabalhos" className="text-sm text-muted-foreground hover:text-primary transition-colors">Meus Trabalhos</Link>
            </div>
          </div>
          
          <div className="flex flex-col gap-6 text-center sm:text-left items-center sm:items-start">
            <h3 className="font-bold text-primary uppercase tracking-widest text-xs">Siga-me</h3>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/fga.deboraduarte" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-4 rounded-2xl bg-white shadow-sm border border-border/50 text-primary hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1"
              >
                <span className="sr-only">Instagram</span>
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-muted-foreground text-center md:text-left">
            &copy; {currentYear || ''} Dra. Débora Duarte Fonoaudiologia. Todos os direitos reservados.
          </p>
          <div className="flex gap-8">
            <Link href="/politica-de-privacidade" className="text-xs text-muted-foreground hover:text-primary transition-colors">Privacidade</Link>
            <Link href="/termos-de-uso" className="text-xs text-muted-foreground hover:text-primary transition-colors">Termos de Uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
