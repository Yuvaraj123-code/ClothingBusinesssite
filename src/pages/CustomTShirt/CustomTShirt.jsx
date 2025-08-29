import React from 'react';
import { useCart } from '../../hooks/useCart';

const CustomTShirt = () => {
  const [selectedColor, setSelectedColor] = React.useState('#ffffff');
  const [selectedSize, setSelectedSize] = React.useState('M');
  const [customText, setCustomText] = React.useState('Your Text Here');
  const [fontSize, setFontSize] = React.useState(24);
  const [textColor, setTextColor] = React.useState('#000000');
  const [fontFamily, setFontFamily] = React.useState('Arial');
  const [textPosition, setTextPosition] = React.useState({ x: 50, y: 40 });
  const { addToCart } = useCart();

  const shirtColors = [
    '#ffffff', '#000000', '#ff6b6b', '#4ecdc4', '#45b7d1', 
    '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8', '#ffa07a'
  ];

  const fonts = ['Arial', 'Helvetica', 'Times New Roman', 'Georgia', 'Verdana', 'Comic Sans MS'];

  const handleAddToCart = () => {
    const customProduct = {
      id: 'custom-' + Date.now(),
      name: 'Custom T-Shirt',
      price: 34.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
      category: 'custom'
    };

    const customization = {
      color: selectedColor,
      size: selectedSize,
      text: customText,
      fontSize,
      textColor,
      fontFamily,
      position: textPosition
    };

    addToCart(customProduct, 1, customization);
    alert('Custom T-shirt added to cart!');
  };

  return (
    <div className="custom-tshirt-page">
      <div className="container">
        <div className="page-header">
          <h1>Design Your Perfect T-Shirt</h1>
          <p>Create something unique with our design tools</p>
        </div>

        <div className="designer-content">
          {/* Design Preview */}
          <div className="design-preview">
            <div className="tshirt-canvas">
              <div 
                className="tshirt-base"
                style={{ backgroundColor: selectedColor }}
              >
                <div 
                  className="custom-text"
                  style={{
                    left: `${textPosition.x}%`,
                    top: `${textPosition.y}%`,
                    fontSize: `${fontSize}px`,
                    color: textColor,
                    fontFamily: fontFamily,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {customText}
                </div>
              </div>
            </div>
            <div className="design-info">
              <h3>Live Preview</h3>
              <p>Size: {selectedSize} | Color: {selectedColor}</p>
              <div className="price-info">
                <span className="price">₹ 340.99</span>
                <span className="shipping">+ Free Shipping</span>
              </div>
            </div>
          </div>

          {/* Design Controls */}
          <div className="design-controls">
            <div className="control-section">
              <h3>T-Shirt Color</h3>
              <div className="color-palette">
                {shirtColors.map(color => (
                  <button
                    key={color}
                    className={`color-option ${selectedColor === color ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>

            <div className="control-section">
              <h3>Size</h3>
              <div className="size-options">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                  <button
                    key={size}
                    className={`size-option ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-section">
              <h3>Custom Text</h3>
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="text-input"
                placeholder="Enter your text"
              />
            </div>

            <div className="control-section">
              <h3>Font Style</h3>
              <select 
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="font-select"
              >
                {fonts.map(font => (
                  <option key={font} value={font}>{font}</option>
                ))}
              </select>
            </div>

            <div className="control-section">
              <h3>Font Size</h3>
              <input
                type="range"
                min="12"
                max="48"
                value={fontSize}
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="size-slider"
              />
              <span>{fontSize}px</span>
            </div>

            <div className="control-section">
              <h3>Text Color</h3>
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="color-picker"
              />
            </div>

            <div className="control-section">
              <h3>Position</h3>
              <div className="position-controls">
                <label>
                  Horizontal: 
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={textPosition.x}
                    onChange={(e) => setTextPosition({...textPosition, x: parseInt(e.target.value)})}
                  />
                </label>
                <label>
                  Vertical:
                  <input
                    type="range"
                    min="20"
                    max="80"
                    value={textPosition.y}
                    onChange={(e) => setTextPosition({...textPosition, y: parseInt(e.target.value)})}
                  />
                </label>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn-secondary">Save Design</button>
              <button className="btn-primary" onClick={handleAddToCart}>
                Add to Cart - ₹ 34.99
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CustomTShirt;