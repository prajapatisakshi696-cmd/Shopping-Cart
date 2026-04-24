'use client';
import { useWishlist } from '@/context/WishlistContext';
import WishlistCard from '@/components/WishlistCard';

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p className="text-center text-gray-500">No items in wishlist</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((item: { id: any; }) => (
            <WishlistCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
}