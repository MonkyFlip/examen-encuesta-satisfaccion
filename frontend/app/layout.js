// app/layout.js
import './globals.css';

export const metadata = {
  title:       'Encuesta de Satisfacción',
  description: 'Comparte tu experiencia con nuestro servicio.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[#f5f6fa] antialiased">
        {children}
      </body>
    </html>
  );
}
