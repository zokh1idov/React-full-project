import { FaFacebook, FaGithub, FaTwitter } from "react-icons/fa";
import "./fayl.css";
import { IoLogoInstagram } from "react-icons/io";
import { RiAppleFill, RiGoogleFill, RiMastercardFill, RiPaypalFill, RiVisaLine } from "react-icons/ri";
function Footer() {
  return (
    <>
      <footer class="site-footer">
        <div class="newsletter-banner">
          <h2>STAY UPTO DATE ABOUT OUR LATEST OFFERS</h2>
          <div class="newsletter-form">
            <div class="input-wrapper">
              <input type="text" placeholder="Enter your email address" />
            </div>
            <button type="submit">Subscribe to Newsletter</button>
          </div>
        </div>

        <div class="footer-content">
          <div class="footer-brand">
            <div class="logo">SHOP.CO</div>
            <p>
              We have clothes that suits your style and which you're proud to
              wear. From women to men.
            </p>
            <div class="social-links">
              <a href="#" class="social-icon"><FaTwitter /></a>
              <a href="#" class="social-icon fb"><FaFacebook /></a>
              <a href="#" class="social-icon"><IoLogoInstagram /></a>
              <a href="#" class="social-icon"><FaGithub /></a>
            </div>
          </div>

          <div class="footer-links-grid">
            <div class="footer-column">
              <h3>COMPANY</h3>
              <ul>
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Features</a>
                </li>
                <li>
                  <a href="#">Works</a>
                </li>
                <li>
                  <a href="#">Career</a>
                </li>
              </ul>
            </div>
            <div class="footer-column">
              <h3>HELP</h3>
              <ul>
                <li>
                  <a href="#">Customer Support</a>
                </li>
                <li>
                  <a href="#">Delivery Details</a>
                </li>
                <li>
                  <a href="#">Terms & Conditions</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
              </ul>
            </div>
            <div class="footer-column">
              <h3>FAQ</h3>
              <ul>
                <li>
                  <a href="#">Account</a>
                </li>
                <li>
                  <a href="#">Manage Deliveries</a>
                </li>
                <li>
                  <a href="#">Orders</a>
                </li>
                <li>
                  <a href="#">Payments</a>
                </li>
              </ul>
            </div>
            <div class="footer-column">
              <h3>RESOURCES</h3>
              <ul>
                <li>
                  <a href="#">Free eBooks</a>
                </li>
                <li>
                  <a href="#">Development Tutorial</a>
                </li>
                <li>
                  <a href="#">How to - Blog</a>
                </li>
                <li>
                  <a href="#">Youtube Playlist</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="copyright">Shop.co © 2000-2023, All Rights Reserved</div>
          <div class="payment-methods">
            <span class="payment-badge"><RiVisaLine /></span>
            <span class="payment-badge"><RiMastercardFill /></span>
            <span class="payment-badge"><RiPaypalFill /></span>
            <span class="payment-badge"><RiAppleFill/></span>
            <span class="payment-badge"><RiGoogleFill/></span>
          </div>
        </div>
      </footer>
    </>   
  );
}

export default Footer;