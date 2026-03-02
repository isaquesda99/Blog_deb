import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText, ShieldCheck, Copyright, ExternalLink, UserCheck, RefreshCw } from 'lucide-react';

export default function TermosDeUso() {
  const sections = [
    {
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: "1. Finalidade do Site",
      content: "Este site tem caráter informativo e institucional. Nosso objetivo é apresentar o trabalho da Dra. Débora Duarte e compartilhar conhecimentos sobre o desenvolvimento infantil. O conteúdo aqui disponibilizado não substitui, em hipótese alguma, uma avaliação, diagnóstico ou acompanhamento fonoaudiológico individualizado."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-accent" />,
      title: "2. Responsabilidade Profissional",
      content: "As informações publicadas são baseadas em evidências científicas e na experiência clínica da Tia Débora. No entanto, como cada criança é um universo único, o uso das informações gerais é de responsabilidade do usuário, sendo indispensável a busca por atendimento especializado para casos específicos."
    },
    {
      icon: <Copyright className="w-6 h-6 text-primary" />,
      title: "3. Propriedade e Direitos Autorais",
      content: "Todo o carinho colocado nos textos, imagens e na identidade visual deste site é protegido por direitos autorais. A reprodução, cópia ou uso comercial de qualquer material sem autorização prévia por escrito é proibida."
    },
    {
      icon: <ExternalLink className="w-6 h-6 text-accent" />,
      title: "4. Conteúdo de Terceiros",
      content: "Para enriquecer sua experiência, podemos incluir links para redes sociais (como o @fga.deboraduarte). Não temos controle sobre as políticas de privacidade ou conteúdos dessas plataformas externas, por isso recomendamos a leitura dos termos próprios de cada uma."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-primary" />,
      title: "5. Sua Privacidade (LGPD)",
      content: "Levamos a sério a segurança dos seus dados. O tratamento de qualquer informação pessoal coletada segue rigorosamente a Lei Geral de Proteção de Dados (LGPD – Lei nº 13.709/2018). Nosso compromisso é com a transparência e o respeito à sua família."
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-accent" />,
      title: "6. Alterações e Atualizações",
      content: "Estes Termos de Uso podem ser atualizados a qualquer momento para refletir melhorias em nossos serviços ou mudanças legais. Recomendamos que você visite esta página periodicamente."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen selection:bg-primary/20">
      <Header />
      
      <main className="flex-grow bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Transparência e Cuidado</span>
              <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-6">Termos de Uso</h1>
              <p className="text-muted-foreground text-lg">
                Última atualização: Março de 2026
              </p>
            </div>

            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-primary/5">
              <div className="space-y-12">
                {sections.map((section, index) => (
                  <section key={index} className="group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-muted rounded-2xl group-hover:bg-primary/10 transition-colors">
                        {section.icon}
                      </div>
                      <h2 className="font-headline text-2xl font-bold text-primary">{section.title}</h2>
                    </div>
                    <p className="font-body text-muted-foreground leading-relaxed pl-2 md:pl-16">
                      {section.content}
                    </p>
                  </section>
                ))}
              </div>

              <div className="mt-16 pt-8 border-t border-dashed border-primary/10 text-center">
                <p className="text-sm text-muted-foreground italic">
                  Dúvidas sobre estes termos? Entre em contato através do nosso Instagram oficial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
