import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">

          <div className="col-lg-3 col-md-6 mb-4">
            <h4 className="footer-logo">AVROX</h4>
            <p>
              Premium oversized t-shirts for bold streetwear lovers.
            </p>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Quick Links</h5>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Shop</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Categories</h5>
            <ul>
              <li><a href="#">Oversized Tees</a></li>
              <li><a href="#">Graphic Tees</a></li>
              <li><a href="#">New Arrivals</a></li>
              <li><a href="#">Best Sellers</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Subscribe</h5>
            <p>Get updates on new drops & offers</p>

            <div className="footer-input">
              <input type="email" placeholder="Enter email" />
              <button>→</button>
            </div>
          </div>

        </div>

        <div className="footer-bottom text-center">
          <p>© 2026 AVROX. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;