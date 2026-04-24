"use client";

import Filters from "@/components/Filters";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import React, { createContext, useContext, useState } from "react";
const CartContext = createContext<any>(null);


type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

const products: Product[] = [
  { id: 1, title: "iPhone 15", price: 79999, image: "/iphone.jpg" },
  { id: 2, title: "Samsung S23", price: 74999, image: "/s23.jpg" },
  { id: 3, title: "Boat Earbuds", price: 1299, image: "/earbuds.jpg" },
  { id: 4, title: "Boat Headphones", price: 2999, image: "/headphone.jpg" },
  { id: 5, title: "Mechanical Keyboard", price: 4999, image: "/keyboard.jpg" },
  { id: 6, title: "Lenovo Laptop", price: 55999, image: "/laptop.jpg" },
  { id: 7, title: "MacBook Air", price: 99999, image: "/macbook.jpg" },
  { id: 8, title: "Mouse", price: 999, image: "/mouse.jpg" },
  { id: 9, title: "Tablet", price: 56999, image: "/tablet.jpg" },
  { id: 10, title: "Apple Watch", price: 5999, image: "/watch.jpg" },
];
export default function Page() {
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    let matchesPrice = true;

    if (price === "low") matchesPrice = product.price < 5000;
    if (price === "mid")
      matchesPrice = product.price >= 5000 && product.price <= 20000;
    if (price === "high") matchesPrice = product.price > 20000;

    return matchesSearch && matchesPrice;
  });

    function addToCart(product: Product) {
        const { addToCart} = useCart();
        addToCart(product);
    }
  return (
    <div className="container">
      <h2>Shop Products</h2>

      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />
        <Filters price={price} setPrice={setPrice} />
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function useCart(): { addToCart: any; } {
    throw new Error("Function not implemented.");
}
