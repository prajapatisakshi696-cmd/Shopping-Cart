"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar">
        <div className="navbar-container">
          <Link href="/" className="logo">Shopping Cart</Link>
          <div className="nav-buttons">
            <Link href="/cart" className="nav-btn">Cart ({cart.length})</Link>
          </div>
        </div>
    </nav>
  );
}
