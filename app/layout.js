import "./globals.css";

export const metadata = {
  title: "ola",
  description: "Implementação do tabnews.com.br para curso.dev",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
