import "./globals.css";

export const metadata = {
  title: "Berber Randevu Sistemi",
  description: "Berberler için basit randevu yönetim paneli",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
