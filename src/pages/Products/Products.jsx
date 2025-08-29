import React from 'react';
import { useProducts } from '../../hooks/useProducts';
import { useCart } from '../../hooks/useCart';


const Products = () => {
  const { products, categories, getProductsByCategory } = useProducts();
  const { addToCart, addToWishlist } = useCart();
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [sortBy, setSortBy] = React.useState('name');
  const [priceRange, setPriceRange] = React.useState([0, 200]);

  const filteredProducts = React.useMemo(() => {
    let filtered = getProductsByCategory(selectedCategory === 'all' ? null : selectedCategory);
    
    // Price filter
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );
    
    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return a.name.localeCompare(b.name);
      }
    });
    
    return filtered;
  }, [selectedCategory, sortBy, priceRange, getProductsByCategory]);

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1>Our Collection</h1>
          <p>Discover premium clothing that defines your style</p>
        </div>

        <div className="products-content">
          {/* Filters Sidebar */}
          <div className="filters-sidebar">
            <div className="filter-section">
              <h3>Categories</h3>
              <div className="category-filters">
                <button 
                  className={selectedCategory === 'all' ? 'active' : ''}
                  onClick={() => setSelectedCategory('all')}
                >
                  All Products
                </button>
                {categories.map(category => (
                  <button
                    key={category.id}
                    className={selectedCategory === category.slug ? 'active' : ''}
                    onClick={() => setSelectedCategory(category.slug)}
                  >
                    {category.name} ({category.count})
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-section">
              <h3>Price Range</h3>
              <div className="price-filter">
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="price-slider"
                />
                <div className="price-display">
                  ₹ {priceRange[0]} - ₹ {priceRange[1]}
                </div>
              </div>
            </div>

            <div className="filter-section">
              <h3>Size</h3>
              <div className="size-filters">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                  <button key={size} className="size-btn">{size}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-main">
            <div className="products-header">
              <div className="results-info">
                <span>{filteredProducts.length} products found</span>
              </div>
              <div className="sort-controls">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="name">Name A-Z</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            <div className="products-grid">
              {filteredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    <div className="product-overlay">
                      <button 
                        className="btn-quick-view"
                        onClick={() => addToCart(product)}
                      >
                        Quick Add
                      </button>
                      <button 
                        className="btn-wishlist"
                        onClick={() => addToWishlist(product)}
                      >
                        ❤️
                      </button>
                      <a href={`/products/${product.id}`} className="btn-details">
                        View Details
                      </a>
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
                      <span className="stars">
                        {'⭐'.repeat(Math.floor(product.rating))}
                      </span>
                      <span>({product.reviews})</span>
                    </div>
                    <div className="product-colors">
                      {product.colors.map(color => (
                        <span 
                          key={color} 
                          className="color-dot"
                          style={{ backgroundColor: color }}
                        ></span>
                      ))}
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
          </div>
        </div>
      </div>
    </div>
  );
};
export default Products;