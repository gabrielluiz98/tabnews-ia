export const metadata = {
  title: "Hello World - Next.js 16",
  description: "Projeto simples com Next.js 16 e React 19",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
