import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>HomeNest</h2>
          <p>Helping you find your dream home with trusted listings and expert guidance.</p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: info@homenest.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Mathura, India</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </div>

      <hr />

      <p className="footer-bottom">
        © 2026 HomeNest. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;