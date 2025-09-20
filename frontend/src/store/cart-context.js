// src/store/cart-context.js
import React, { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // ✅ Add product with size + color variations
  function addToCart(product, selectedSize, selectedColor) {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (it) =>
          it.id === product.id &&
          it.selectedSize === (selectedSize || "Not selected") &&
          (it.selectedColor?.name || "Not selected") ===
            (selectedColor?.name || "Not selected")
      );

      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }

      return [
        ...prev,
        {
          ...product,
          selectedSize: selectedSize || "Not selected",
          selectedColor: selectedColor || { name: "Not selected" },
          quantity: 1,
        },
      ];
    });

    setIsOpen(true);
  }

  function removeFromCart(index) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function decreaseQty(index) {
    setItems((prev) => {
      const updated = [...prev];
      if (updated[index].quantity > 1) {
        updated[index].quantity -= 1;
        return updated;
      } else {
        return updated.filter((_, i) => i !== index);
      }
    });
  }

  function increaseQty(index) {
    setItems((prev) => {
      const updated = [...prev];
      updated[index].quantity += 1;
      return updated;
    });
  }

  function clear() {
    setItems([]);
  }

  const value = {
    items,
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clear,
    isOpen,
    setIsOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
