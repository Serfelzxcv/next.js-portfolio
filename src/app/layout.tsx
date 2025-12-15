import "./globals.css";
import AppBar from "@/components/layout/AppBar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-black text-white">
        <AppBar />
        {children}
      </body>
    </html>
  );
}
