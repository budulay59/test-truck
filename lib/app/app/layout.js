import './globals.css';

export const metadata = {
  title: 'TestTruck — Інспекто автопарку',
  description: 'Передрейсовий огляд тягача та причепа',
  manifest: '/manifest.json',
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#1e3a8a" />
      </head>
      <body className="min-h-screen bg-gray-100 antialiased">{children}</body>
    </html>
  );
}
