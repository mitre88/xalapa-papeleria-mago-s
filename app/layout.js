import './globals.css';

export const metadata = {
  title: 'Papelería Mago’s',
  description: 'Sitio informativo de Papelería Mago’s en Xalapa.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
