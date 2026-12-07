
import { useState } from "react";
import { products } from "../../data/products.js";

function ProductCard({ product, cartItems, toggleCart }) {
  const { id, name, price, inStock, left, description } = product;

  // Individual card states
  const [qty, setQty] = useState(1);
  const [soldOut, setSoldOut] = useState(!inStock);
  const [showDetails, setShowDetails] = useState(false);
  const [liked, setLiked] = useState(false);

  const lineTotal = price * qty;

  const isInCart = cartItems.some((item) => item.id === id);

  return (
    <div className="product-card">
      <h2>
        {name}{" "}
        <button
          onClick={() => setLiked(!liked)}
          className="like-button"
        >
          {liked ? "♥" : "♡"}
        </button>
      </h2>

      <h3>Rs {price}</h3>

      {soldOut && (
        <span className="sold-out-badge">Sold Out</span>
      )}

      {!soldOut && left < 5 && (
        <span className="low-stock-badge">
          Only {left} left!
        </span>
      )}

      {!soldOut && (
        <>
          <div className="quantity-controls">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>
              -
            </button>

            <span>{qty}</span>

            <button onClick={() => setQty(qty + 1)}>
              +
            </button>
          </div>

          <p>Line total: Rs {lineTotal}</p>

          <button
            className="add-button"
            onClick={() => toggleCart({ ...product, qty })}
          >
            {isInCart ? "Remove from Cart" : "Add to Cart"}
          </button>
        </>
      )}

      <button
        onClick={() => setSoldOut(!soldOut)}
        className="stock-button"
      >
        {soldOut ? "Back in stock" : "Mark as sold out"}
      </button>

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="details-button"
      >
        {showDetails ? "Hide details" : "Show details"}
      </button>

      {showDetails && <p>{description}</p>}
    </div>
  );
}

function ProductCards({ cartItems, toggleCart }) {

  // Search state
  const [search, setSearch] = useState("");

  // Filter products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="product-section" id="products">

      <h1>Our Delicious Menu</h1>

      <p className="section-subtitle">
        Freshly baked treats, made with love!
      </p>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="product-search"
      />

      {/* Product count */}
      <p className="product-count">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      <div className="products">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cartItems={cartItems}
              toggleCart={toggleCart}
            />
          ))
        ) : (
          <p className="no-products">
            No products match your search.
          </p>
        )}

      </div>
    </section>
  );
}

export default ProductCards;

