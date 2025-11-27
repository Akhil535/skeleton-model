import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGoldPrice } from '../context/GoldPriceContext';
import InquiryForm from '../components/InquiryForm';

const ProductPage = () => {
  const { id } = useParams();
  const [showInquiry, setShowInquiry] = useState(false);
  const [product, setProduct] = useState(null);
  const [weight, setWeight] = useState('');
  const { goldPrice, loading: goldLoading } = useGoldPrice();

  const productsData = [
    {
      id: 1,
      name: "Diamond Engagement Ring",
      category: "Rings",
      description: "Create your perfect engagement ring with premium diamonds. Choose from various diamond cuts and gold types to match your unique love story.",
      basePrice: 65, // This will be overridden by live gold price
      makingCharge: 20,
      estimatedDays: 10,
      features: ["Premium GIA Certified Diamonds", "18K/14K Gold Options", "Custom Design Consultation", "Lifetime Warranty", "Free Resizing"],
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&crop=center"
    },
    {
    id: 2,
    name: "Gold Pearl Necklace",
    category: "Necklaces",
    description: "Elegant gold necklace with AAA quality freshwater pearls. Adjustable length for perfect fit.",
    basePrice: 220,
    makingCharge: 55,
    estimatedDays: 7,
    features: ["Freshwater Pearls", "22K Gold", "Adjustable Chain", "Secure Clasp", "Gift Box Included"],
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop&crop=center",
    popularity: "⭐ Customer Favorite",
    deliveryInfo: "Standard 7 days"
  },
  {
    id: 3,
    name: "Sapphire Earrings",
    category: "Earrings",
    description: "Stunning natural sapphire earrings in white or yellow gold. Hypoallergenic and lightweight.",
    basePrice: 200,
    makingCharge: 65,
    estimatedDays: 8,
    features: ["Natural Sapphires", "White/Yellow Gold", "Hypoallergenic", "Lightweight", "Multiple Sizes"],
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop&crop=center",
    popularity: "💎 Premium Quality",
    deliveryInfo: "8 days crafting"
  },
  {
    id: 4,
    name: "Custom Wedding Band",
    category: "Rings",
    description: "Personalized wedding bands with free engraving. Available in various widths and finishes.",
    basePrice: 165,
    makingCharge: 45,
    estimatedDays: 6,
    features: ["Free Engraving", "Comfort Fit", "Multiple Widths", "Diamond Accents", "Matching Sets"],
    image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop&crop=center",
    popularity: "💍 Couples Choice",
    deliveryInfo: "Fast 6 days delivery"
  },
  {
    id: 5,
    name: "Emerald Bracelet",
    category: "Bracelets",
    description: "Luxurious emerald bracelet with diamond accents. Features vibrant Colombian emeralds.",
    basePrice: 255,
    makingCharge: 90,
    estimatedDays: 12,
    features: ["Colombian Emeralds", "Diamond Accents", "Secure Clasp", "Adjustable", "Premium Packaging"],
    image: "https://images.unsplash.com/photo-1588444650700-6c7f0c89d36b?w=400&h=400&fit=crop&crop=center",
    popularity: "💚 Exclusive Design",
    deliveryInfo: "12 days detailed work"
  },
  {
    id: 6,
    name: "Ruby Pendant",
    category: "Necklaces",
    description: "Vibrant ruby pendant on high-quality gold chain. Choose your preferred chain length.",
    basePrice: 210,
    makingCharge: 60,
    estimatedDays: 9,
    features: ["Natural Rubies", "Gold Chain", "Multiple Lengths", "Secure Bail", "Gift Ready"],
    image: "https://images.unsplash.com/photo-1596944946757-6a5f366ad5ff?w=400&h=400&fit=crop&crop=center",
    popularity: "❤️ Hot Item",
    deliveryInfo: "9 days standard"
  },
  {
    id: 7,
    name: "Diamond Stud Earrings",
    category: "Earrings",
    description: "Classic diamond studs in various carat weights. Timeless design for everyday elegance.",
    basePrice: 225,
    makingCharge: 50,
    estimatedDays: 5,
    features: ["GIA Certified", "Four-Prong Setting", "Screw Backs", "Multiple Weights", "Timeless"],
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&h=400&fit=crop&crop=center",
    popularity: "✨ Everyday Luxury",
    deliveryInfo: "Express 5 days"
  },
  {
    id: 8,
    name: "Gold Bangle Set",
    category: "Bracelets",
    description: "Traditional gold bangles with modern design. Perfect for weddings and special occasions.",
    basePrice: 210,
    makingCharge: 50,
    estimatedDays: 9,
    features: ["Traditional Design", "Modern Finish", "Set of 4", "Secure Lock", "Adjustable"],
    image: "https://images.unsplash.com/photo-1588444837495-c6cea5c4c5b9?w=400&h=400&fit=crop&crop=center",
    popularity: "🌟 Traditional Elegance",
    deliveryInfo: "9 days crafting"
  }
  ];

  useEffect(() => {
    const foundProduct = productsData.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
  }, [id]);

  // Calculate price using live gold price
  const calculatePrice = (grams) => {
    if (!grams || grams <= 0) return '0';
    if (!product || !goldPrice) return '0';
    
    const goldPricePerGram = goldPrice;
    const makingCost = grams * product.makingCharge;
    const goldValue = grams * goldPricePerGram;
    return (goldValue + makingCost).toFixed(2);
  };

  // Calculate only gold value
  const calculateGoldValue = (grams) => {
    if (!grams || grams <= 0) return '0';
    if (!goldPrice) return '0';
    
    return (grams * goldPrice).toFixed(2);
  };

  // Calculate making charges
  const calculateMakingCharges = (grams) => {
    if (!grams || grams <= 0) return '0';
    if (!product) return '0';
    
    return (grams * product.makingCharge).toFixed(2);
  };

  if (!product) {
    return (
      <div className="container">
        <div className="breadcrumb">
          <div className="breadcrumb-content">
            <Link to="/">Home</Link> &gt; <span>Product Not Found</span>
          </div>
        </div>
        <div style={{textAlign: 'center', padding: '60px 0'}}>
          <h2>Product not found</h2>
          <Link to="/" className="inquiry-btn" style={{display: 'inline-block', width: 'auto', marginTop: '20px'}}>
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="breadcrumb">
        <div className="breadcrumb-content">
          <Link to="/">Home</Link> &gt; <Link to="/">Products</Link> &gt; <span>{product.name}</span>
        </div>
      </div>

      <div className="container">
        <div className="product-detail">
          <div className="product-image-large">
            <img 
              src={product.image} 
              alt={product.name}
              style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px'}}
            />
          </div>
          
          <div className="product-info-detail">
            <h1>{product.name}</h1>
            <p className="product-category-detail">{product.category}</p>
            <p className="product-description-detail">{product.description}</p>
            
            <div className="features">
              <h3>Features & Benefits:</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="pricing-info">
              <h3>Live Pricing & Customization</h3>
              
              <div className="live-gold-info">
                <div className="gold-price-alert">
                  <span className="live-indicator">● LIVE</span>
                  <span>Current Gold Rate: <strong>${goldPrice?.toFixed(2) || 'Loading...'}/gram</strong></span>
                </div>
              </div>
              
              <div className="price-breakdown">
                <div className="price-item">
                  <span>Gold Rate (Live):</span>
                  <span>${goldPrice?.toFixed(2) || 'Loading...'}/gram</span>
                </div>
                <div className="price-item">
                  <span>Making Charge:</span>
                  <span>${product.makingCharge}/gram</span>
                </div>
                <div className="price-item">
                  <span>Standard Time:</span>
                  <span>{product.estimatedDays} days</span>
                </div>
              </div>

              <div className="calculator">
                <h4>Calculate Your Custom Price</h4>
                
                <div className="form-group">
                  <label>Enter desired weight (grams):</label>
                  <input 
                    type="number" 
                    value={weight}
                    placeholder="e.g., 8.5" 
                    min="1"
                    step="0.1"
                    onChange={(e) => setWeight(e.target.value)}
                  />
                </div>

                {weight && weight > 0 && goldPrice && (
                  <div className="detailed-price-breakdown">
                    <div className="price-component">
                      <span>Gold Value ({weight}g × ${goldPrice.toFixed(2)}):</span>
                      <span>${calculateGoldValue(parseFloat(weight))}</span>
                    </div>
                    <div className="price-component">
                      <span>Making Charges ({weight}g × ${product.makingCharge}):</span>
                      <span>${calculateMakingCharges(parseFloat(weight))}</span>
                    </div>
                    <div className="price-total">
                      <span>Total Estimated Price:</span>
                      <span className="price-highlight">${calculatePrice(parseFloat(weight))}</span>
                    </div>
                  </div>
                )}

                <p className="note">
                  * Prices update automatically with live gold rates. Final price may vary based on design complexity.
                </p>
              </div>

              <button 
                className="inquiry-btn large"
                onClick={() => setShowInquiry(true)}
                disabled={goldLoading}
              >
                {goldLoading ? '🔄 Loading Prices...' : '📞 Request Custom Creation'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showInquiry && (
        <InquiryForm 
          product={product}
          onClose={() => setShowInquiry(false)}
        />
      )}
    </div>
  );
};

export default ProductPage;