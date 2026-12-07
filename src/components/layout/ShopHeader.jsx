
import Logo from "./Logo";
import NavLinks from "./NavLinks";

function ShopHeader({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <Logo />
      <NavLinks />

      <button onClick={onCartClick} className="cart-header-button">
        Cart ({cartCount})
      </button>
    </header>
  );
}

export default ShopHeader;
