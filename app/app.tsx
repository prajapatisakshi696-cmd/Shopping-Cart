"use client";
import "./globals.css";
import { CartProvider } from "../context/CartContext";

export default function AppWrapper({ children }: any) {
  return (
    <CartProvider>
      {children}
    </CartProvider>
  );
}
