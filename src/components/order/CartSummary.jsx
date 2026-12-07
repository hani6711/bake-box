
function CartSummary({ cartItems, setCartItems }) {
  let subtotal = 0;

  for (const item of cartItems) {
    subtotal += item.price * item.qty;
  }

  const delivery = subtotal >= 3000 ? 0 : 100;
  const total = subtotal + delivery;

  return (
    <section className="order cart-summary" id="order">
      <h2>Your Box 🛍️</h2>

      {cartItems.length === 0 ? (
        <p>Your box is empty. Add something yummy!</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <p>{item.name} × {item.qty}</p>
              <p>Rs {item.price * item.qty}</p>

              <button
                onClick={() =>
                  setCartItems(cartItems.filter(
                    (cartItem) => cartItem.id !== item.id
                  ))
                }
              >
                Remove
              </button>
            </div>
          ))}

          <hr />

          <p>Subtotal: Rs {subtotal}</p>
          <p>Delivery: {delivery === 0 ? "Free" : `Rs ${delivery}`}</p>
          <h3>Total: Rs {total}</h3>

          <button onClick={() => setCartItems([])}>
            Clear Cart
          </button>
        </>
      )}
    </section>
  );
}

export default CartSummary;

