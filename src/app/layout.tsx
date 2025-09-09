import './globals.css'; // your global styles
import Navbar from '../components/Navbar'; // adjust path if needed
import Image from 'next/image';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative min-h-screen">
        {/* Fullscreen background image behind content */}
        <Image
          src="/images/two.jpg" // path inside public folder
          alt="Background"
          fill
          priority
          style={{ objectFit: 'cover', zIndex: -1 }}
        />
        {/* Content overlay */}
        <div className="relative z-10">
          <Navbar />
          <main className="px-8 py-20 text-white flex flex-col justify-center items-center min-h-screen">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
