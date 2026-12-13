
import { useState, useEffect } from "react";
import ShopHeader from "./components/layout/ShopHeader";
import ProductCards from "./components/products/ProductCards";
import CartSummary from "./components/order/CartSummary";
import Reviews from "./components/reviews/Reviews";
import Footer from "./components/layout/Footer";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);
  const [search, setSearch] = useState("");

  const [cartIds, setCartIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cartIds")) || [];
    } catch {
      return [];
    }
  });

  // Fetch products using useEffect
  useEffect(() => {
    async function getProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/products.json");

        if (!response.ok) {
          throw new Error("Unable to load products.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid products data.");
        }

        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, [tries]);

  // Update browser tab
  useEffect(() => {
    document.title = cartIds.length
      ? `Bake Box (${cartIds.length})`
      : "Bake Box";
  }, [cartIds]);

  // Save cart
  useEffect(() => {
    localStorage.setItem("cartIds", JSON.stringify(cartIds));
  }, [cartIds]);

  // Add or remove cart items
  function toggleCart(product) {
    setCartIds((oldIds) =>
      oldIds.includes(product.id)
        ? oldIds.filter((id) => id !== product.id)
        : [...oldIds, product.id]
    );
  }

  function removeFromCart(id) {
    setCartIds((oldIds) => oldIds.filter((item) => item !== id));
  }

  function clearCart() {
    setCartIds([]);
  }

  const cartItems = products
    .filter((product) => cartIds.includes(product.id))
    .map((product) => ({ ...product, qty: 1 }));

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading && products.length === 0) {
    return <h1>Loading the menu...</h1>;
  }

  if (error && products.length === 0) {
    return (
      <div>
        <h2>Something went wrong!</h2>
        <p>{error}</p>
        <button onClick={() => setTries((n) => n + 1)}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      <ShopHeader
        cartCount={cartIds.length}
        onCartClick={() =>
          document.getElementById("order")?.scrollIntoView({
            behavior: "smooth"
          })
        }
      />

      <ProductCards
        products={filteredProducts}
        cartItems={cartItems}
        toggleCart={toggleCart}
        search={search}
        setSearch={setSearch}
        loading={loading}
      />

      <CartSummary
        cartItems={cartItems}
        onRemove={removeFromCart}
        onClear={clearCart}
      />

      <Reviews />
      <Footer />
    </>
  );
}

export default App;
