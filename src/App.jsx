
import ShopHeader from "./components/layout/ShopHeader";
import ProductCards from "./components/products/ProductCards";
import Reviews from "./components/reviews/Reviews";
import CartSummary from "./components/order/CartSummary";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <ShopHeader />
      <ProductCards />
      <Reviews />
      <CartSummary />
      <Footer />
    </>
  );
}

export default App;
