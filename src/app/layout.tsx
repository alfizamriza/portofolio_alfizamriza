import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/lib/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "Alfi Zamriza — Software Engineer & Creative Designer",
  description:
    "Building modern software, crafting visual experiences. Portfolio of Alfi Zamriza.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
