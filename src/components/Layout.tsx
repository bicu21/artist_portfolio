// src/app/layout.tsx or app/layout.tsx
import './globals.css'  // your global styles
import Navbar from './Navbar'; // adjust relative path as needed

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
