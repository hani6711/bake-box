import Badge from "./Badge";

function BrownieCard() {
  let price = 450;

  return (
    <div className="product-card">
      <div className="product-icon">🍫</div>

      <h2>Chocolate Brownie</h2>

      <p>Rich and fudgy chocolate brownie.</p>

      <h3>Rs {price}</h3>

      <Badge />
    </div>
  );
}

export default BrownieCard;