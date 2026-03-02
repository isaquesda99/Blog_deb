import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dra. Débora Duarte | Fonoaudiologia Infantil',
  description: 'Especialista em desenvolvimento da fala, linguagem e processamento auditivo infantil. Atendimento humanizado e lúdico com Dra. Débora Duarte.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/20 selection:text-primary">
        {children}
      </body>
    </html>
  );
}
