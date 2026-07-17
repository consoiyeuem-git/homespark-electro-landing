"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/types/store";

type CartItem = {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

type CartContextValue = {
  cartItems: CartItem[];
  wishlist: string[];
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  isWished: (productId: string) => boolean;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const CART_KEY = "dien-may-thuy-dam-cart";
const WISHLIST_KEY = "dien-may-thuy-dam-wishlist";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    const cart = localStorage.getItem(CART_KEY);
    const wishes = localStorage.getItem(WISHLIST_KEY);

    if (cart) {
      setCartItems(JSON.parse(cart));
    }

    if (wishes) {
      setWishlist(JSON.parse(wishes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const value = useMemo<CartContextValue>(() => {
    const addToCart = (product: Product, quantity = 1) => {
      setCartItems((current) => {
        const existing = current.find((item) => item.productId === product.id);

        if (existing) {
          return current.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }

        return [
          ...current,
          {
            id: `cart-${product.id}`,
            productId: product.id,
            name: product.name,
            price: product.salePrice,
            quantity,
            image: product.images[0]?.src ?? "/assets/products/fallback-card.svg",
          },
        ];
      });
    };

    const updateQuantity = (productId: string, quantity: number) => {
      setCartItems((current) =>
        current
          .map((item) =>
            item.productId === productId ? { ...item, quantity } : item,
          )
          .filter((item) => item.quantity > 0),
      );
    };

    const removeFromCart = (productId: string) => {
      setCartItems((current) => current.filter((item) => item.productId !== productId));
    };

    const toggleWishlist = (productId: string) => {
      setWishlist((current) =>
        current.includes(productId)
          ? current.filter((id) => id !== productId)
          : [...current, productId],
      );
    };

    const clearCart = () => setCartItems([]);

    return {
      cartItems,
      wishlist,
      addToCart,
      updateQuantity,
      removeFromCart,
      toggleWishlist,
      isWished: (productId: string) => wishlist.includes(productId),
      clearCart,
      cartCount: cartItems.reduce((total, item) => total + item.quantity, 0),
      subtotal: cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    };
  }, [cartItems, wishlist]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
