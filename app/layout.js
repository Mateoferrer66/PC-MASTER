import "./globals.css";
import Background3D from "@/components/Background3D";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatBotWidget from "@/components/ChatBotWidget";

export const metadata = {
  title: "PC MASTER | Luxury PC & Console Services",
  description: "Plataforma premium para mantenimiento, reparación y venta de PCs, consolas y componentes de alto rendimiento.",
  keywords: ["PC gamer", "mantenimiento PC", "reparación consolas", "hardware", "gaming", "PC MASTER"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Background3D />
        <CustomCursor />
        <Navbar />
        <main style={{ position: 'relative', zIndex: 1, minHeight: '100vh', paddingTop: '80px' }}>
          {children}
        </main>
        <WhatsAppButton />
        <ChatBotWidget />
      </body>
    </html>
  );
}
