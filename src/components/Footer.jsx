import React from "react";
import "../styles/Footer.scss";
import { FaInstagram, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Левая часть */}
        <div className="footer__left">
          <h3 className="footer__logo">DubaiEstate</h3>
          <p>Business Bay, Dubai, UAE</p>
          <a href="mailto:info@DubaiEstate" className="footer__email">
            info@DubaiEstate
          </a>
        </div>

        {/* Центр */}
        <div className="footer__center">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href="https://wa.me/9701232212" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
          <a href="https://t.me/your_telegram" target="_blank" rel="noopener noreferrer">
            <FaTelegramPlane />
          </a>
        </div>

        {/* Правая часть */}
        <div className="footer__right">
          <a href="tel:+9701232212" className="footer__phone">
            +970 123 22 12
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
