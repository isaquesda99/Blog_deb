
'use client';

import { Instagram } from 'lucide-react';
import InstagramEmbed from './InstagramEmbed';

export default function InstagramFeed() {
  const featuredPosts = [
    {
      title: "Sinais de Alerta",
      url: "https://www.instagram.com/reel/DUVcx0MkdVr/"
    },
    {
      title: "Dicas Práticas",
      url: "https://www.instagram.com/p/DSXfF2xkewI/"
    },
    {
      title: "Minha Rotina",
      url: "https://www.instagram.com/reel/DSCTDbCjn94/"
    },
    {
      title: "Terapia Lúdica",
      url: "https://www.instagram.com/reel/DLp7G_iPjOi/"
    },
    {
      title: "Desenvolvimento",
      url: "https://www.instagram.com/p/DOWdm6FEfPb/"
    }
  ];

  return (
    <section id="trabalhos" className="py-16 md:py-24 bg-background border-t">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-center md:text-left">
            <span className="text-accent text-sm font-bold uppercase tracking-widest mb-2 block">Portfólio e Dicas</span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Meus Trabalhos</h2>
          </div>
          <a 
            href="https://www.instagram.com/fga.deboraduarte" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center justify-center gap-2 text-primary hover:text-accent transition-colors font-bold bg-muted/50 px-6 py-3 rounded-full md:bg-transparent md:p-0"
          >
            <Instagram className="w-5 h-5" /> @fga.deboraduarte
          </a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {featuredPosts.map((post, idx) => (
            <div key={idx} className="flex flex-col bg-white rounded-[2rem] shadow-sm border overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-muted/30 py-4 px-6 border-b text-center">
                <span className="text-xs font-bold text-primary/70 uppercase tracking-[0.2em]">{post.title}</span>
              </div>
              <div className="p-2">
                <InstagramEmbed url={post.url} />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a 
            href="https://www.instagram.com/fga.deboraduarte" 
            target="_blank" 
            className="inline-flex items-center gap-3 bg-primary text-white px-10 py-5 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            <Instagram className="w-6 h-6" /> Ver mais publicações
          </a>
        </div>
      </div>
    </section>
  );
}
