import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light mt-5">
      <div className="container py-5">
        <div className="row g-4">
          {/* Brand Section */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3 text-light">Book Bazaar</h5>
            <p className="text-light small">
              Your trusted marketplace for buying and selling books. Connect with fellow readers and
              give books a second life. Founded in 2020, we've helped thousands of students and
              book lovers find their next great read.
            </p>
            <p className="text-light small mb-0">
              Operating Hours: Monday - Friday, 9:00 AM - 6:00 PM IST
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2">
            <h6 className="fw-semibold mb-3 text-light">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-light text-decoration-none">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/marketplace" className="text-light text-decoration-none">
                  Browse Books
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/sell" className="text-light text-decoration-none">
                  Sell a Book
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/register" className="text-light text-decoration-none">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-md-3">
            <h6 className="fw-semibold mb-3 text-light">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#about" className="text-light text-decoration-none">
                  About Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#contact" className="text-light text-decoration-none">
                  Contact
                </a>
              </li>
              <li className="mb-2">
                <a href="#faq" className="text-light text-decoration-none">
                  FAQ
                </a>
              </li>
              <li className="mb-2">
                <a href="#terms" className="text-light text-decoration-none">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-3">
            <h6 className="fw-semibold mb-3 text-light">Contact</h6>
            <ul className="list-unstyled small">
              <li className="mb-2 text-light">
                Email: support@bookbazaar.com
              </li>
              <li className="mb-2 text-light">
                Phone: +91 98765 43210
              </li>
              <li className="mb-2 text-light">
                Address: 123 Book Street, Knowledge City, Mumbai - 400001, Maharashtra, India
              </li>
              <li className="mb-2 text-light">
                Customer Service: help@bookbazaar.com
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        {/* Copyright */}
        <div className="row">
          <div className="col-12 text-center text-light small">
            <p className="mb-0">
              &copy; {currentYear} Book Bazaar. All rights reserved. | Made for book lovers worldwide
            </p>
            <p className="mb-0 mt-2">
              Privacy Policy | Refund Policy | Shipping Information
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

