import React from 'react';
import { Link } from 'react-router-dom';
import ProductCarousel from '../components/ProductCarousel';
import { productsData } from '../data/products';

const Home = () => {
  // Use products from central data file
  const newProducts = productsData.slice(0, 4); // First 4 products as new arrivals
  const recommendedProducts = productsData.slice(4, 8); // Next 4 as recommended

  // ... rest of your Home.jsx code remains the same
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" style={{
        background: 'linear-gradient(rgba(26, 26, 26, 0.8), rgba(42, 42, 42, 0.9)), url(https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&h=700&fit=crop) center/cover',
        color: 'white',
        textAlign: 'center',
        padding: '120px 20px',
        marginBottom: '60px'
      }}>
        <div className="container">
          <h1 style={{
            fontSize: '3.5rem',
            marginBottom: '1.5rem',
            fontWeight: 'bold',
            fontFamily: 'Georgia, serif'
          }}>
            Custom Jewelry Made Exclusively for You
          </h1>
          <p style={{
            fontSize: '1.3rem',
            maxWidth: '700px',
            margin: '0 auto 3rem',
            lineHeight: '1.6',
            opacity: '0.9'
          }}>
            Create your perfect piece with our bespoke jewelry service. Every item is handcrafted to your specifications using premium materials and expert craftsmanship.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/product/1" className="inquiry-btn" style={{
              maxWidth: '220px',
              padding: '15px 30px',
              fontSize: '1.1rem',
              background: 'linear-gradient(135deg, #d4af37, #b8941f)'
            }}>
              🎨 Start Your Design
            </Link>
            <button className="inquiry-btn" style={{
              maxWidth: '220px',
              padding: '15px 30px',
              fontSize: '1.1rem',
              background: 'transparent',
              border: '2px solid #d4af37',
              color: 'white'
            }}>
              📞 Book Consultation
            </button>
          </div>
        </div>
      </section>

      <div className="container">
        {/* New Arrivals */}
        <section style={{ marginBottom: '80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">New Arrivals</h2>
            <p className="section-subtitle">
              Discover our latest custom jewelry designs crafted with precision and passion
            </p>
          </div>
          <ProductCarousel products={newProducts} />
        </section>

        {/* Recommended Products */}
        <section style={{ marginBottom: '80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="section-title">Recommended For You</h2>
            <p className="section-subtitle">
              Popular custom pieces loved by our valued customers
            </p>
          </div>
          <ProductCarousel products={recommendedProducts} />
        </section>

        {/* Features Section */}
        <section style={{
          textAlign: 'center',
          padding: '80px 0',
          background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)',
          color: 'white',
          borderRadius: '20px',
          marginBottom: '60px'
        }}>
          <h2 className="section-title" style={{ color: '#d4af37' }}>
            Why Choose Custom Jewelry?
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            marginTop: '60px'
          }}>
            {[
              {
                icon: "🎨",
                title: "Unique Design",
                description: "Every piece is uniquely crafted to your vision and personal preferences. No two pieces are ever the same."
              },
              {
                icon: "⚡",
                title: "Quick Turnaround",
                description: "Get your custom jewelry in 5-14 days with our express service options. Fast delivery guaranteed."
              },
              {
                icon: "💎",
                title: "Premium Quality",
                description: "We use only the finest materials and expert craftsmanship. All pieces come with quality certification."
              }
            ].map((feature, index) => (
              <div key={index} style={{
                padding: '30px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '15px',
                backdropFilter: 'blur(10px)'
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '20px'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  color: '#d4af37',
                  marginBottom: '15px',
                  fontSize: '1.4rem'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  lineHeight: '1.6',
                  opacity: '0.9',
                  fontSize: '1rem'
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;