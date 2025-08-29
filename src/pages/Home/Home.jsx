import React from 'react';
import { useProducts } from '../../hooks/useProducts';
import { useCart } from '../../hooks/useCart';

const Home = () => {
  const { products } = useProducts();
  const { addToCart, addToWishlist } = useCart();

  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Elevate Your Style</h1>
            <p>Discover premium fashion that speaks to your unique personality. From custom designs to curated collections.</p>
            <div className="hero-buttons">
              <button className="btn-primary">Shop Collection</button>
              <button className="btn-secondary">Design Custom</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-card">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500" alt="Fashion" />
            </div>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <h3>10K+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat">
            <h3>500+</h3>
            <p>Unique Designs</p>
          </div>
          <div className="stat">
            <h3>24/7</h3>
            <p>Support</p>
          </div>
        </div>
      </section>
      <section className="featured-products">
        <div className="container">
          <h2>Featured Products</h2>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <div className="product-overlay">
                    <button 
                      className="btn-quick-view"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                    <button 
                      className="btn-wishlist"
                      onClick={() => addToWishlist(product)}
                    >
                      ❤️
                    </button>
                  </div>
                  {product.originalPrice > product.price && (
                    <div className="discount-badge">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </div>
                  )}
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="product-rating">
                    <span className="stars">⭐⭐⭐⭐⭐</span>
                    <span>({product.reviews})</span>
                  </div>
                  <div className="product-price">
                    <span className="current-price">₹ {product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="original-price">₹ {product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="section-footer">
            <a href="/products" className="btn-primary">View All Products</a>
          </div>
        </div>
      </section>

      {/* Custom T-Shirt CTA */}
      <section className="custom-cta">
        <div className="container">
          <div className="cta-content">
            <div className="cta-text">
              <h2>Design Your Perfect T-Shirt</h2>
              <p>Unleash your creativity with our advanced design tools. Create custom t-shirts with your own text, colors, and graphics.</p>
              <ul>
                <li>✨ Professional printing quality</li>
                <li>🎨 Unlimited design possibilities</li>
                <li>📦 Fast shipping worldwide</li>
                <li>💯 100% satisfaction guarantee</li>
              </ul>
              <a href="/custom-tshirt" className="btn-primary">Start Designing</a>
            </div>
            <div className="cta-image">
              <img src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400" alt="Custom T-Shirt" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Amazing quality and fast shipping! The custom t-shirt turned out exactly as I designed it."</p>
              </div>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60" alt="Customer" />
                <div>
                  <h4>Mike Johnson</h4>
                  <p>Verified Buyer</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"ThreadCrafters has the best selection and quality. I've ordered multiple times and always impressed!"</p>
              </div>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1494790108755-2616b612b550?w=60" alt="Customer" />
                <div>
                  <h4>Sarah Williams</h4>
                  <p>Verified Buyer</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The custom design tool is so easy to use. Created matching shirts for our entire team effortlessly."</p>
              </div>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60" alt="Customer" />
                <div>
                  <h4>David Chen</h4>
                  <p>Verified Buyer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;