import './globals.css';

export const metadata = {
  title: 'Ld_chocolate',
  description: 'Корпусные конфеты ручной работы. Москва и доставка по всей России.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
