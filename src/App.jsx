
import EffectLab from "./practice/EffectLab";
import { useState } from "react";

import ShopHeader from "./components/layout/ShopHeader";
import ProductCards from "./components/products/ProductCards";
import Reviews from "./components/reviews/Reviews";
import CartSummary from "./components/order/CartSummary";
import Footer from "./components/layout/Footer";

function App() {
  const [cartItems, setCartItems] = useState([]);

  function toggleCart(product) {
    const exists = cartItems.some(
      (item) => item.id === product.id
    );

    if (exists) {
      setCartItems(
        cartItems.filter((item) => item.id !== product.id)
      );
    } else {
      setCartItems([...cartItems, product]);
    }
  }

  const cartCount = cartItems.length;

  return (
    <>
      <ShopHeader
        cartCount={cartCount}
        onCartClick={() => {
          document.getElementById("order")?.scrollIntoView({
            behavior: "smooth"
          });
        }}
      />

      <ProductCards
        cartItems={cartItems}
        toggleCart={toggleCart}
      />

      <CartSummary
        cartItems={cartItems}
        setCartItems={setCartItems}
      />

      <Reviews />

      <Footer />

      {/* Lab 12 Task 1 */}
      <EffectLab />
    </>
  );
}

export default App;

