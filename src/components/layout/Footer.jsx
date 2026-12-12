
import ContactInfo from "./ContactInfo";
import StallInfo from "./StallInfo";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <ContactInfo />
        <StallInfo />
      </div>

      <p>© 2026 Noor's Bake Box</p>
    </footer>
  );
}

export default Footer;
