
import { products } from "../../data/products.js";

function ProductCard({ name, price, inStock, left }) {
  return (
    <div className="product-card">

      <h2>{name}</h2>

      <h3>Rs {price}</h3>

      {!inStock && (
        <span className="sold-out-badge">
          Sold Out
        </span>
      )}

      {inStock && left < 5 && (
        <span className="low-stock-badge">
          Only {left} left!
        </span>
      )}

      {inStock ? (
        <button className="add-button">
          Add to box
        </button>
      ) : (
        <button className="unavailable-button" disabled>
          Unavailable
        </button>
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
          />
        ))}
      </div>

    </section>
  );
}

export default ProductCards;
