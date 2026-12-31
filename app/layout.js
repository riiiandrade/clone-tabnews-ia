import "./globals.css";

export const metadata = {
  title: "Estamos construindo a pagina",
  description: "Implementação do tabnews.com.br para curso.dev",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
