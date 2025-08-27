import './globals.css';

export const metadata = {
  title: 'Josué Santos - Desenvolvedor Backend',
  description: 'Portfólio de Josué Santos, desenvolvedor backend Java especializado em soluções escaláveis.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
