import React from 'react';
const ProductContext = React.createContext();
export { ProductContext };
export const ProductProvider = ({ children }) => {

  const [products] = React.useState([
    {
      id: 1,
      name: "Premium Cotton T-Shirt",
      price: 29.99,
      originalPrice: 39.99,
      category: "t-shirts",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
      rating: 4.8,
      reviews: 156,
      colors: ["#000000", "#ffffff", "#ff6b6b", "#4ecdc4"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      description: "Ultra-soft premium cotton t-shirt with perfect fit and durability."
    },
    {
      id: 2,
      name: "Designer Hoodie",
      price: 79.99,
      originalPrice: 99.99,
      category: "hoodies",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
      rating: 4.9,
      reviews: 89,
      colors: ["#2c3e50", "#e74c3c", "#9b59b6"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: "Cozy designer hoodie with modern cut and premium materials."
    },
    {
      id: 3,
      name: "Vintage Denim Jacket",
      price: 89.99,
      originalPrice: 120.99,
      category: "jackets",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
      rating: 4.7,
      reviews: 203,
      colors: ["#34495e", "#3498db"],
      sizes: ["S", "M", "L", "XL"],
      description: "Classic vintage-style denim jacket with authentic wash and fit."
    },
    {
      id: 4,
      name: "Athletic Performance Shirt",
      price: 34.99,
      originalPrice: 44.99,
      category: "activewear",
      image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400",
      rating: 4.6,
      reviews: 127,
      colors: ["#27ae60", "#f39c12", "#e74c3c"],
      sizes: ["XS", "S", "M", "L", "XL"],
      description: "High-performance athletic shirt with moisture-wicking technology."
    },
    {
      id: 5,
      name: "Casual Button-Down",
      price: 59.99,
      originalPrice: 79.99,
      category: "shirts",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
      rating: 4.5,
      reviews: 94,
      colors: ["#ffffff", "#3498db", "#34495e"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: "Versatile casual button-down shirt perfect for any occasion."
    },
    {
      id: 6,
      name: "Luxury Polo Shirt",
      price: 69.99,
      originalPrice: 89.99,
      category: "polo",
      image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400",
      rating: 4.8,
      reviews: 178,
      colors: ["#2c3e50", "#ffffff", "#e74c3c"],
      sizes: ["S", "M", "L", "XL"],
      description: "Premium polo shirt with refined details and superior comfort."
    }
  ]);

  const [categories] = React.useState([
    { id: 1, name: "T-Shirts", slug: "t-shirts", count: 45 },
    { id: 2, name: "Hoodies", slug: "hoodies", count: 23 },
    { id: 3, name: "Jackets", slug: "jackets", count: 18 },
    { id: 4, name: "Activewear", slug: "activewear", count: 32 },
    { id: 5, name: "Shirts", slug: "shirts", count: 27 },
    { id: 6, name: "Polo", slug: "polo", count: 15 }
  ]);

  const getProductById = (id) => {
    return products.find(product => product.id === parseInt(id));
  };

  const getProductsByCategory = (category) => {
    if (!category || category === 'all') return products;
    return products.filter(product => product.category === category);
  };

  const searchProducts = (query) => {
    return products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
  };

  const value = {
    products,
    categories,
    getProductById,
    getProductsByCategory,
    searchProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

