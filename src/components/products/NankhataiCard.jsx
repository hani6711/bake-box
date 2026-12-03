import Badge from "./Badge";

function NankhataiCard() {
  let price = 300;

  return (
    <div className="product-card">
      <div className="product-icon">🍪</div>

      <h2>Nankhatai</h2>

      <p>Traditional homemade biscuits.</p>

      <h3>Rs {price}</h3>

      <Badge />
    </div>
  );
}

export default NankhataiCard;