import type { Metadata } from "next";
import "./globals.css";
import Nav from "./components/nav/nav";
import Footer from "./components/footer/footer";

export const metadata: Metadata = {
  title: "Tairua Residential Care | Rest Home and Hospital Care",
  description:
    "Explore rest home and hospital care at Tairua Residential Care in the Coromandel. Contact our team to discuss care needs and arrange a visit.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
