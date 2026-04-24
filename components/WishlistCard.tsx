"use client";
import { useWishlist } from "../context/WishlistContext";
export default function WishlistCard({ item }: any) {
  const { removeFromWishlist } = useWishlist();

  return (
    <div className="bg-white p-4 shadow rounded flex justify-between">
      <span>{item.title}</span>
      <button onClick={() => removeFromWishlist(item.id)} className="text-red-500">
        Remove
      </button>
    </div>
  );
}
