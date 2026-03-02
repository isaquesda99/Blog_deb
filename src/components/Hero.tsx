
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative w-full py-16 md:py-32 overflow-hidden bg-secondary/30">
      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="max-w-2xl text-center lg:text-left order-2 lg:order-1">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold text-primary mb-6 leading-tight">
            Comunicação infantil com <span className="text-accent">carinho e técnica</span>.
          </h1>
          <p className="font-body text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
            Dra. Débora Duarte: Fonoaudiologia especializada para transformar o desenvolvimento da fala em uma jornada leve para seu filho.
          </p>
        </div>
        
        {heroImage && (
          <div className="relative w-full max-w-sm md:max-w-lg aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl rotate-2 md:rotate-3 border-4 md:border-8 border-white order-1 lg:order-2">
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          </div>
        )}
      </div>
      
      <div className="absolute top-0 right-0 w-32 h-32 md:w-64 md:h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 md:w-96 md:h-96 bg-primary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
    </section>
  );
}
