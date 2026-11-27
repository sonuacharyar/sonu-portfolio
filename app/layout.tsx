
import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sonu Acharya | Developer Portfolio",
  description:
    "Explore the portfolio, technical skills, projects and experience of Sonu Acharya, MCA student and aspiring software developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
