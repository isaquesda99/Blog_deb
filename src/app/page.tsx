
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import InstagramFeed from '@/components/InstagramFeed';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { MessageCircle, Star, Heart, Sun, Activity, Instagram } from 'lucide-react';

export default function Home() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-image');
  
  const services = [
    {
      title: "Fala e Linguagem",
      description: "Auxílio no desenvolvimento da fala, trocas na escrita e compreensão verbal para crianças em fase de crescimento.",
      icon: <MessageCircle className="w-8 h-8 text-primary" />,
      color: "bg-primary/10"
    },
    {
      title: "Processamento Auditivo",
      description: "Treinamento especializado para melhorar como o cérebro interpreta as informações sonoras do ambiente.",
      icon: <Star className="w-8 h-8 text-accent" />,
      color: "bg-accent/10"
    },
    {
      title: "Dificuldades de Aprendizagem",
      description: "Apoio fonoaudiológico focado em crianças que enfrentam desafios nos processos de leitura e escrita.",
      icon: <Sun className="w-8 h-8 text-secondary-foreground" />,
      color: "bg-secondary"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen selection:bg-primary/20">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        <section id="sobre" className="py-16 md:py-24 bg-muted/50 border-y">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-16 items-center">
              <div className="w-full md:w-1/2 relative">
                <div className="aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white relative z-10 bg-white">
                  {aboutImage && (
                    <Image
                      src={aboutImage.imageUrl}
                      alt="Dra. Débora Duarte - Tia Débora"
                      fill
                      className="object-cover"
                      priority
                    />
                  )}
                </div>
                <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-24 h-24 md:w-32 md:h-32 bg-accent rounded-full -z-10 animate-pulse"></div>
              </div>
              <div className="w-full md:w-1/2 text-center md:text-left">
                <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Sou a Tia Débora 💜</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-6">Quem sou eu?</h2>
                <div className="font-body text-lg text-muted-foreground mb-8 leading-relaxed space-y-4">
                  <p>
                    Sou a Débora Duarte, mas por aqui muitos me conhecem como Tia Débora 💜
                  </p>
                  <p>
                    Tenho 22 anos, sou apaixonada pela fonoaudiologia, pelo desenvolvimento infantil e por cada história que passa por mim. Amo crianças, amo aprender, descobrir novos hobbies e, acima de tudo, transformar vidas através da comunicação. Terapeuta Padovan em formação, com o coração cheio de propósito e amor pelo que faço.
                  </p>
                  <p className="italic font-semibold text-primary/80">
                    Seja bem-vindo(a) ao meu cantinho, onde o cuidado começa pela escuta.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-primary font-bold">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <Heart className="w-5 h-5 text-accent fill-accent" /> Atendimento Lúdico
                  </div>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <Heart className="w-5 h-5 text-accent fill-accent" /> Método Padovan
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-6">Como posso ajudar seu pequeno?</h2>
              <p className="font-body text-lg text-muted-foreground">
                Cada criança é única e merece um olhar atento. Meus atendimentos são personalizados para transformar a comunicação em uma experiência positiva.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="border-none shadow-sm hover:shadow-xl transition-all duration-500 rounded-[2rem] overflow-hidden group">
                  <CardContent className="p-8 md:p-10 text-center">
                    <div className={`${service.color} w-16 h-16 md:w-20 md:h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 md:mb-8 group-hover:scale-110 transition-transform`}>
                      {service.icon}
                    </div>
                    <h3 className="font-headline text-2xl font-bold text-primary mb-4">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="metodo-padovan" className="py-16 md:py-24 bg-secondary/10 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-16">
              <div className="w-full lg:w-1/2 order-2 lg:order-1">
                <div className="relative aspect-video rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-white shadow-xl flex items-center justify-center p-8 md:p-12 border-4 md:border-8 border-white">
                  <div className="text-center">
                    <Activity className="w-16 h-16 md:w-20 md:h-20 text-accent mx-auto mb-6" />
                    <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary mb-2">Andar, Falar, Pensar</h3>
                    <p className="text-muted-foreground italic text-sm">A tríade do desenvolvimento humano</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-[10px] md:text-xs font-bold shadow-sm uppercase tracking-widest">
                    Método Padovan
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 text-center lg:text-left order-1 lg:order-2">
                <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Reorganização Neurofuncional</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-6">O que é o Método Padovan?</h2>
                <div className="font-body text-lg text-muted-foreground space-y-6 leading-relaxed">
                  <p>
                    O Método Padovan é uma abordagem terapêutica que trabalha o corpo de forma integral. Ele recapitula as etapas do desenvolvimento motor — desde o rastejar até o caminhar — para amadurecer e organizar o sistema nervoso central.
                  </p>
                  <p>
                    Ao "refazer" essas trilhas neurológicas, criamos a base necessária para que as funções de fala, linguagem e cognição floresçam. É como preparar o terreno antes de plantar as sementes: um sistema organizado permite que a criança aprenda e se comunique com muito mais facilidade.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                  <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-primary/10">
                    <Heart className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-semibold text-primary/80 text-sm md:text-base">Estimulação Global</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-primary/10">
                    <Heart className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-semibold text-primary/80 text-sm md:text-base">Maturação Cerebral</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-primary/10">
                    <Heart className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-semibold text-primary/80 text-sm md:text-base">Foco e Atenção</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-primary/10">
                    <Heart className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-semibold text-primary/80 text-sm md:text-base">Base de Aprendizado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <InstagramFeed />
        
        <section id="contato" className="py-16 md:py-24 bg-primary text-white overflow-hidden relative">
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6 italic">Vamos acompanhar essa jornada de perto?</h2>
            <p className="text-white/80 mb-10 max-w-2xl mx-auto font-body text-lg md:text-xl px-4">
              Fique por dentro de todas as dicas, novidades e acompanhe meu dia a dia através das redes sociais.
            </p>
            <div className="flex justify-center px-4">
              <a 
                href="https://www.instagram.com/fga.deboraduarte" 
                target="_blank" 
                className="w-full sm:w-auto bg-accent text-white px-8 md:px-12 py-4 md:py-5 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center justify-center gap-3 text-base md:text-lg"
              >
                <Instagram className="w-6 h-6" /> Siga @fga.deboraduarte
              </a>
            </div>
          </div>
          
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
