import { useState } from "react";
import GlobalContext from "./globalContext";

// GlobalProvider provides real state and logic
function GlobalProvider({ children }) {
  const [cart, setCart] = useState([]); 
  const [user, setUser] = useState({ id: 62, name: "leo" });

  // Add product to cart
  function addProductToCart(prod) {
    let copy = [...cart];      // Creates a copy of the current cart
    copy.push(prod);           // Add the new product to the copy
    setCart(copy);             // Update the cart state with the new copy
  }

  // Remove all products
  function clearCart() {
    setCart([]);
  }

  // Remove product
  function removeProductFromCart(id) {
    let filtered = cart.filter((p) => p.id !== id);
    setCart(filtered);
  }

  return (
    <GlobalContext.Provider
      value={{
        cart,
        user,
        addProductToCart,
        clearCart,
        removeProductFromCart,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalProvider;
