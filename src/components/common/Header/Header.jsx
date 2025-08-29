import React from 'react';
import { useCart } from '../../../hooks/useCart';
// import './Header.css';


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const { getCartCount } = useCart();


   React.useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('nav-open');
    } else {
      document.body.classList.remove('nav-open');
    }
    
    // Cleanup on component unmount
    return () => {
      document.body.classList.remove('nav-open');
    };
  }, [isMenuOpen]);

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-info">
            <span>Free shipping on orders over ₹ 1000</span>
            <div className="header-contact">
              <span>📞 1-800-FASHION</span>
              <span>✉️ support@threadcrafters.com</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="header-main">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <h1>ThreadCrafters</h1>
              <span>Premium Fashion</span>
            </div>
            
            <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
              <a href="/" className="nav-link">Home</a>
              <a href="/products" className="nav-link">Products</a>
              <a href="/custom-tshirt" className="nav-link">Custom T-Shirts</a>
              <a href="/about" className="nav-link">About</a>
              <a href="/contact" className="nav-link">Contact</a>
            </nav>
            
            <div className="header-actions">
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                <button className="search-btn">🔍</button>
              </div>
              
              <button className="wishlist-btn">
                ❤️
                <span className="badge">0</span>
              </button>
              
              <a href="/cart" className="cart-btn">
                🛒
                <span className="badge">{getCartCount()}</span>
              </a>
              
              <button 
                className="menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;