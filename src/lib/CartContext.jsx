import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [cartAnim, setCartAnim] = useState(false);

  function addToCart(product, qty = 1) {
    setCart((prev) => {
      // Pour les autocollants, on distingue par type et pack
      if (product.name === 'Autocollants Gaming') {
        const found = prev.find((item) =>
          item.name === product.name && item.type === product.type && item.pack === product.pack
        );
        if (found) {
          return prev.map((item) =>
            item.name === product.name && item.type === product.type && item.pack === product.pack
              ? { ...item, qty: item.qty + qty }
              : item
          );
        }
        return [...prev, { ...product, qty }];
      } else if (product.name === 'COD Point (CP)') {
        // On distingue chaque pack CP par cpOption
        const found = prev.find((item) =>
          item.name === product.name && item.cpOption === product.cpOption
        );
        if (found) {
          return prev.map((item) =>
            item.name === product.name && item.cpOption === product.cpOption
              ? { ...item, qty: item.qty + qty }
              : item
          );
        }
        return [...prev, { ...product, qty }];
      } else {
        const found = prev.find((item) => item.name === product.name);
        if (found) {
          return prev.map((item) =>
            item.name === product.name ? { ...item, qty: item.qty + qty } : item
          );
        }
        return [...prev, { ...product, qty }];
      }
    });
    setCartAnim(true);
  }

  function removeFromCart(name, type, pack) {
    setCart((prev) => prev.filter((item) => {
      if (item.name !== name) return true;
      if (name === 'Autocollants Gaming') {
        return !(item.type === type && item.pack === pack);
      } else if (name === 'COD Point (CP)') {
        // Pour CP, on retire selon cpOption
        return !(item.cpOption === pack); // on passe cpOption dans pack
      }
      return false;
    }));
  }

  function updateQty(name, qty, type, pack) {
    setCart((prev) => prev.map((item) => {
      if (item.name !== name) return item;
      if (name === 'Autocollants Gaming') {
        if (item.type === type && item.pack === pack) return { ...item, qty };
        return item;
      } else if (name === 'COD Point (CP)') {
        if (item.cpOption === pack) return { ...item, qty };
        return item;
      }
      return { ...item, qty };
    }));
  }

  function resetCart() {
    setCart([]);
  }

  function triggerCartAnimation() {
    setCartAnim(true);
  }

  // Reset l'animation après un court délai
  React.useEffect(() => {
    if (cartAnim) {
      const t = setTimeout(() => setCartAnim(false), 700);
      return () => clearTimeout(t);
    }
  }, [cartAnim]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, resetCart, cartAnim, triggerCartAnimation }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
} 