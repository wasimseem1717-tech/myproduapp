import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Products App",
  description: "A simple products showcase app built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
      <header
          style={{
            background: "#faf5f5ff",
            padding: "15px 20px",
            color: "black",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
  <h1 style={{ margin: 0, fontSize: "35px" ,font:"bold" }}>??? Products App</h1>
         <nav>
           <Link href="/" style={{ color:"black", marginRight: "15px" }}>
        Home
        </Link>
            <Link href="/products" style={{ color: "black", marginRight: "15px" }}>
                          Products
        </Link>
          <Link href="/about" style={{ color: "black", marginRight: "15px" }}>
            About
           </Link>
        <Link href="/contact" style={{ color: "black" }}>
              Contact
           </Link>
      </nav>
  </header>
        <main style={{ minHeight: "80vh", padding: "20px" }}>{children}</main>
     <footer
          style={{
            background: "#fffdfdff",
            color: "black",
            font:"bold",
            textAlign: "center",
            padding: "10px",
            marginTop: "20px",
          }}>
          <p>© {new Date().getFullYear()} Products App. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
