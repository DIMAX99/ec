import React from "react";
import Link from "next/link";
export default function Header() {
  return (
    <header className="flex border items-stretch justify-between">
  <div className="p-5 flex items-center font-bold text-xl border-r">
    ECOM
  </div>

  <div className="flex">
    <nav className="flex">
      <Link href="/" className="border-l flex items-center p-5 hover:cursor-pointer">Home</Link>
      <Link href="/products" className="border-l flex items-center p-5 hover:cursor-pointer">Products</Link>
      <Link href="/contact" className="border-l flex items-center p-5 hover:cursor-pointer">Contact</Link>
    </nav>
    <Link href="/cart" className="p-5 border-l hover:cursor-pointer">Cart</Link>
    <Link href="/login" className="p-5 border-l bg-[#DFF754] hover:cursor-pointer">Login / Register</Link>
  </div>
</header>
  );
}
