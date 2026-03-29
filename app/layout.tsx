import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mobile Shell Demo",
  description: "A professional PWA shell architecture for fixed viewport / iOS layout stability.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Mobile Shell",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: 'cover', // Critical for handling notches and Safe Areas
  themeColor: "#0055ff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* h-dvh + overflow-hidden on body ensures the layout is stable when keyboard opens */}
      <body className="antialiased bg-white text-zinc-900 h-dvh overflow-hidden" suppressHydrationWarning>
        
        {/* The Shell: A flexbox flex-col with dynamic height */}
        <div className="relative z-20 flex flex-col h-dvh w-full overflow-hidden bg-white shadow-xl">
          
          {/* Fixed Header (outside the scroll area) */}
          <nav className="h-[60px] md:h-16 flex items-center justify-between px-6 border-b border-zinc-100 bg-white/80 backdrop-blur-md z-30 shrink-0">
            <h1 className="font-black italic text-xl uppercase tracking-tighter">Mobile Shell</h1>
            <div className="w-8 h-8 rounded-full bg-blue-500 shadow-sm" />
          </nav>

          {/* DYNAMIC SCROLL CONTAINER (The core of the solution) */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth [WebkitOverflowScrolling:touch] overscroll-y-contain">
            <div className="relative min-h-full flex flex-col"> 

              <main className="grow bg-transparent p-6">
                {children}
              </main>

              {/* Optional: Padding at the bottom to avoid overlapping with OS home indicators in PWA */}
              <div className="h-20 md:hidden" />
            </div>
          </div>

          {/* Fixed Footer Menu (outside the scroll area) */}
          <footer className="h-16 border-t border-zinc-100 bg-white flex items-center justify-around px-4 shrink-0 z-30">
             <div className="w-10 h-10 rounded-xl bg-zinc-50" />
             <div className="w-10 h-10 rounded-xl bg-blue-500 shadow-lg" />
             <div className="w-10 h-10 rounded-xl bg-zinc-50" />
          </footer>
        </div>
      </body>
    </html>
  );
}
