function RollCard() {
  let price = 250;

  return (
    <div className="product-card">
      <div className="product-icon">🥐</div>

      <h2>Cinnamon Roll</h2>

      <p>Soft rolls with sweet cinnamon.</p>

      <h3>Rs {price}</h3>
    </div>
  );
}

export default RollCard;