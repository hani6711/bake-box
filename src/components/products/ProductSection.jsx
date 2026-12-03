import BrownieCard from "./BrownieCard";
import NankhataiCard from "./NankhataiCard";
import RollCard from "./RollCard";

function ProductSection() {
  return (
    <section className="product-section" id="products">
      <h1>Our Delicious Menu</h1>
      <p className="section-subtitle">
        Freshly baked treats, made with love!
      </p>

      <div className="products">
        <BrownieCard />
        <NankhataiCard />
        <RollCard />
      </div>
    </section>
  );
}

export default ProductSection;