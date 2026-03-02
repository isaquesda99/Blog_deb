import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface ArticleCardProps {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  category: string;
}

export default function ArticleCard({ title, description, imageUrl, imageHint, category }: ArticleCardProps) {
  // Garantimos que imageUrl não seja apenas uma string vazia ou nula para evitar erros de hidratação e console
  const hasValidImage = !!imageUrl && imageUrl.trim().length > 0;

  return (
    <Card className="group border-none bg-white/50 backdrop-blur-sm shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden">
      <div className="relative h-56 overflow-hidden">
        {hasValidImage ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={imageHint}
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <span className="text-muted-foreground text-xs italic">Imagem indisponível</span>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-primary px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
      </div>
      <CardHeader className="pt-6">
        <h3 className="font-headline text-2xl font-bold text-primary leading-snug group-hover:text-accent transition-colors">
          {title}
        </h3>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="font-body text-muted-foreground line-clamp-3 text-sm leading-relaxed">
          {description}
        </p>
      </CardContent>
      <CardFooter className="pt-0 pb-6">
        <Button variant="link" className="p-0 h-auto text-accent group-hover:gap-3 transition-all" asChild>
          <button className="flex items-center gap-2">
            Ler mais <ArrowRight className="w-4 h-4" />
          </button>
        </Button>
      </CardFooter>
    </Card>
  );
}
