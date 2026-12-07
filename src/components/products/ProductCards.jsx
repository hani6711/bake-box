
import { useState } from "react";
import { products } from "../../data/products.js";

function ProductCard({ name, price, inStock, left, description }) {

  // Each card has its own state
  const [qty, setQty] = useState(1);
  const [soldOut, setSoldOut] = useState(!inStock);
  const [showDetails, setShowDetails] = useState(false);
  const [liked, setLiked] = useState(false);

  // Calculate line total
  const lineTotal = price * qty;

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

      {/* Sold out badge */}
      {soldOut && (
        <span className="sold-out-badge">
          Sold Out
        </span>
      )}

      {/* Low stock note */}
      {!soldOut && left < 5 && (
        <span className="low-stock-badge">
          Only {left} left!
        </span>
      )}

      {/* Quantity and line total */}
      {!soldOut && (
        <>
          <div className="quantity-controls">

            <button onClick={() => setQty(Math.max(1, qty - 1))}>
              -
            </button>

            <span> {qty} </span>

            <button onClick={() => setQty(qty + 1)}>
              +
            </button>

          </div>

          <p>Line total: Rs {lineTotal}</p>
        </>
      )}

      {/* Shop owner's stock button */}
      <button
        onClick={() => setSoldOut(!soldOut)}
        className="stock-button"
      >
        {soldOut ? "Back in stock" : "Mark as sold out"}
      </button>

      {/* Product details */}
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="details-button"
      >
        {showDetails ? "Hide details" : "Show details"}
      </button>

      {showDetails && (
        <p>{description}</p>
      )}

    </div>
  );
}

function ProductCards() {
  return (
    <section className="product-section" id="products">

      <h1>Our Delicious Menu</h1>

      <p className="section-subtitle">
        Freshly baked treats, made with love!
      </p>

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            left={product.left}
            description={product.description}
          />
        ))}
      </div>

    </section>
  );
}

export default ProductCards;

