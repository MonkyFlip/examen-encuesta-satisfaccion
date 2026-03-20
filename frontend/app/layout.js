// app/layout.js
// ------------------------------------------------------------
// Layout raíz de Next.js App Router.
// Define metadatos globales y la estructura HTML base.
// ------------------------------------------------------------

import './globals.css';

export const metadata = {
  title:       'Encuesta de Satisfacción',
  description: 'Ayúdanos a mejorar nuestro servicio compartiendo tu experiencia.',
  keywords:    ['encuesta', 'satisfacción', 'opinión', 'servicio al cliente'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-surface-subtle antialiased">
        {children}
      </body>
    </html>
  );
}
