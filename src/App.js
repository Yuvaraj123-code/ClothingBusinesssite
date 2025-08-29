import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import Header from './components/common/Header/Header.jsx';
import Footer from './components/common/Footer/Footer';
import Home from './pages/Home/Home';
import Products from './pages/Products/Products.jsx';
// import ProductDetails from './pages/ProductDetails/ProductDetails';
// import CustomTShirt from './pages/CustomTShirt/CustomTShirt';
import Cart from './pages/Cart/Cart';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
// import NotFound from './pages/NotFound/NotFound';
import './styles/globals.css';
import './App.css';

function App() {
  return (
    <CartProvider>
      <ProductProvider>
        <Router>
          <div className="App">
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                {/* <Route path="/products/:id" element={<ProductDetails />} /> */}
                {/* <Route path="/custom-tshirt" element={<CustomTShirt />} /> */}
                <Route path="/cart" element={<Cart />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                {/* <Route path="*" element={<NotFound />} /> */}
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ProductProvider>
    </CartProvider>
  );
}
export default App;