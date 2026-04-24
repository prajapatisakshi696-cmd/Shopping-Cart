'use client';
import { createContext, useContext, useState } from 'react';


const WishlistContext = createContext<any>(null);


export function WishlistProvider({ children }: any) {
const [wishlist, setWishlist] = useState<any[]>([]);


const addToWishlist = (product: any) => {
setWishlist(prev => [...prev, product]);
};


const removeFromWishlist = (id: number) => {
setWishlist(prev => prev.filter(p => p.id !== id));
};


return (
<WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist }}>
{children}
</WishlistContext.Provider>
);
}


export const useWishlist = () => useContext(WishlistContext);