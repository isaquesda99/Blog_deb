import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Shield, Info, Lock, Share2, Cookie, UserCheck, Heart } from 'lucide-react';

export default function PoliticaDePrivacidade() {
  const sections = [
    {
      icon: <Info className="w-6 h-6 text-primary" />,
      title: "1. Quais informações podem ser coletadas?",
      content: "Coletamos apenas os dados necessários para atender você da melhor forma possível, como nome, telefone e e-mail enviados voluntariamente. Também podem ser coletadas informações automáticas de navegação (IP, tipo de navegador, páginas acessadas) para melhorar sua experiência por aqui."
    },
    {
      icon: <Lock className="w-6 h-6 text-accent" />,
      title: "2. Para que usamos essas informações?",
      content: "Utilizamos seus dados apenas para responder mensagens, realizar agendamentos, enviar informações sobre os serviços e melhorar a navegação no site. Seus dados não são vendidos, alugados ou compartilhados para fins comerciais."
    },
    {
      icon: <Heart className="w-6 h-6 text-primary" />,
      title: "3. Sobre dados sensíveis",
      content: "Este site não coleta informações clínicas ou dados sensíveis relacionados à saúde. Informações médicas ou detalhes sobre atendimentos são tratados exclusivamente em ambiente profissional, com total confidencialidade e segurança."
    },
    {
      icon: <Share2 className="w-6 h-6 text-accent" />,
      title: "4. Compartilhamento de informações",
      content: "Seus dados só poderão ser compartilhados quando houver obrigação legal ou for necessário para o funcionamento técnico do site (como hospedagem). Plataformas externas como Instagram e WhatsApp possuem suas próprias Políticas de Privacidade."
    },
    {
      icon: <Cookie className="w-6 h-6 text-primary" />,
      title: "5. Cookies",
      content: "Utilizamos cookies apenas para melhorar sua experiência e entender como o site é utilizado. Você pode desativá-los a qualquer momento nas configurações do seu navegador."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-accent" />,
      title: "6. Seus direitos",
      content: "De acordo com a LGPD, você pode solicitar a qualquer momento a confirmação do uso, o acesso, a correção ou a exclusão dos seus dados, além da revogação do consentimento."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen selection:bg-primary/20">
      <Header />
      
      <main className="flex-grow bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Privacidade e Segurança 💛</span>
              <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-6">Política de Privacidade</h1>
              <p className="font-body text-muted-foreground text-lg mb-4">
                Última atualização: Março de 2026
              </p>
              <div className="max-w-2xl mx-auto bg-white/50 p-6 rounded-2xl border border-primary/5">
                <p className="text-primary italic font-medium">
                  "Aqui no site da Dra. Débora Duarte, o cuidado começa desde o primeiro contato — inclusive com as suas informações."
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-primary/5">
              <p className="text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
                Esta Política de Privacidade explica, de forma simples e transparente, como seus dados são tratados, sempre em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                {sections.map((section, index) => (
                  <section key={index} className="group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-muted rounded-2xl group-hover:bg-primary/10 transition-colors">
                        {section.icon}
                      </div>
                      <h2 className="font-headline text-xl font-bold text-primary">{section.title}</h2>
                    </div>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      {section.content}
                    </p>
                  </section>
                ))}
              </div>

              <div className="mt-16 pt-8 border-t border-dashed border-primary/10 text-center">
                <p className="text-sm text-muted-foreground">
                  Valorizamos a sua confiança. Em caso de dúvidas sobre como seus dados são tratados, entre em contato conosco.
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
