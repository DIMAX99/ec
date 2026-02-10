import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "../../shared/header/header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
    </>
        
  );
}
