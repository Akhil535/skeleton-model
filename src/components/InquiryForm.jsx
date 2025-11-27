import React, { useState } from 'react';

const InquiryForm = ({ product, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    weight: '',
    customizationDays: '7',
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Custom HTML email template for jewelry business
      const htmlTemplate = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .header { background: linear-gradient(135deg, #d4af37, #b8941f); color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .details { background: white; padding: 20px; border-radius: 8px; margin: 10px 0; }
            .section { margin: 15px 0; }
            .label { font-weight: bold; color: #d4af37; }
            .product-info { background: #fff9e6; padding: 15px; border-left: 4px solid #d4af37; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>✨ Luxury Jewelers - New Custom Order</h1>
            <p>You have received a new jewelry inquiry</p>
          </div>
          
          <div class="content">
            <div class="section">
              <h2>👤 Customer Information</h2>
              <div class="details">
                <p><span class="label">Name:</span> ${formData.name}</p>
                <p><span class="label">Phone:</span> ${formData.phone}</p>
                <p><span class="label">Email:</span> ${formData.email}</p>
              </div>
            </div>

            <div class="section">
              <h2>💎 Product Details</h2>
              <div class="product-info">
                <p><span class="label">Product:</span> ${product.name}</p>
                <p><span class="label">Category:</span> ${product.category}</p>
                <p><span class="label">Desired Weight:</span> ${formData.weight || 'Not specified'} grams</p>
                <p><span class="label">Customization Time:</span> ${formData.customizationDays} days</p>
                <p><span class="label">Estimated Price:</span> $${calculatePrice(formData.weight || 0)}</p>
                <p><span class="label">Delivery Date:</span> ${getDeliveryDate(formData.customizationDays)}</p>
              </div>
            </div>

            <div class="section">
              <h2>🎨 Special Requests & Design Notes</h2>
              <div class="details">
                <p>${formData.specialRequests || 'No special requests provided'}</p>
              </div>
            </div>

            <div class="section">
              <h2>📋 Action Required</h2>
              <div class="details">
                <p>✅ Contact customer within 24 hours</p>
                <p>✅ Confirm design specifications</p>
                <p>✅ Provide final quotation</p>
                <p>✅ Schedule production timeline</p>
              </div>
            </div>
          </div>

          <div class="footer">
            <p>This inquiry was submitted through Luxury Jewelers website on ${new Date().toLocaleString()}</p>
            <p>💍 Luxury Jewelers - Crafting Your Dreams into Reality</p>
          </div>
        </body>
        </html>
      `;

      const response = await fetch('https://formsubmit.co/ajax/sumieva2316@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          // Basic form data
          _subject: `💎 New Jewelry Order - ${product.name} - ${formData.name}`,
          _template: 'table',
          _cc: 'sumieva2316@gmail.com', // CC to yourself if needed
          _replyto: formData.email, // Auto-reply to customer
          
          // Custom fields for better organization
          customer_name: formData.name,
          customer_phone: formData.phone,
          customer_email: formData.email,
          product_name: product.name,
          product_category: product.category,
          product_weight: formData.weight || 'Not specified',
          customization_days: formData.customizationDays,
          special_requests: formData.specialRequests || 'None',
          estimated_price: `$${calculatePrice(formData.weight || 0)}`,
          delivery_date: getDeliveryDate(formData.customizationDays),
          inquiry_date: new Date().toLocaleString(),
          urgency: 'High Priority - Jewelry Order',
          
          // HTML email content
          _html: htmlTemplate
        })
      });

      const result = await response.json();
      
      if (result.success) {
        alert('✨ Thank you for your custom jewelry inquiry! Our master jewelers will contact you within 24 hours to discuss your design.');
        onClose();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Error:', error);
      // Fallback to professional mailto
      sendProfessionalMailto();
    } finally {
      setIsSubmitting(false);
    }
  };

  // Professional fallback mailto method
  const sendProfessionalMailto = () => {
    const subject = `💎 Custom Jewelry Order - ${product.name}`;
    const body = `
✨ LUXURY JEWELERS - CUSTOM ORDER INQUIRY ✨

CUSTOMER INFORMATION:
────────────────────
👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email}

PRODUCT DETAILS:
────────────────
💎 Product: ${product.name}
📂 Category: ${product.category}
⚖️ Desired Weight: ${formData.weight || 'To be discussed'} grams
⏰ Customization Time: ${formData.customizationDays} days
💰 Estimated Price: $${calculatePrice(formData.weight || 0)}
📅 Expected Delivery: ${getDeliveryDate(formData.customizationDays)}

DESIGN SPECIFICATIONS:
──────────────────────
${formData.specialRequests || 'Standard design - no special requests'}

ACTION REQUIRED:
────────────────
✅ Contact customer within 24 hours
✅ Confirm design specifications  
✅ Provide final quotation
✅ Schedule production timeline

Submitted: ${new Date().toLocaleString()}

---
💍 Luxury Jewelers - Crafting Your Dreams into Reality
📧 akhiljithu1999@gmail.com
    `.trim();

    const mailtoLink = `mailto:akhiljithu1999@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.open(mailtoLink, '_blank');
    alert('✨ Please check your email and click "Send" to submit your custom jewelry inquiry to our design team.');
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculatePrice = (weight) => {
    if (!weight || weight <= 0) return '0';
    const goldPrice = weight * product.basePrice;
    const makingCost = weight * product.makingCharge;
    return (goldPrice + makingCost).toFixed(2);
  };

  const getDeliveryDate = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + parseInt(days));
    return date.toLocaleDateString();
  };

  return (
    <div className="inquiry-modal">
      <div className="inquiry-form">
        <div style={{textAlign: 'center', marginBottom: '20px'}}>
          <h2>✨ Custom Jewelry Order</h2>
          <p style={{color: '#666', fontSize: '1.1rem'}}>
            For: <strong>{product.name}</strong>
          </p>
          <div style={{
            background: 'linear-gradient(135deg, #fff9e6, #fff0cc)',
            padding: '15px',
            borderRadius: '8px',
            margin: '10px 0',
            border: '2px solid #d4af37'
          }}>
            <p style={{margin: 0, color: '#b8941f', fontWeight: 'bold'}}>
              💎 Our master jewelers will contact you within 24 hours
            </p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>👤 Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label>📞 Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
            />
          </div>

          <div className="form-group">
            <label>📧 Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email address"
            />
          </div>

          <div className="form-group">
            <label>⚖️ Desired Weight (grams)</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              min="1"
              step="0.1"
              placeholder="Enter weight in grams for accurate pricing"
            />
          </div>

          <div className="form-group">
            <label>⏰ Customization Time</label>
            <select
              name="customizationDays"
              value={formData.customizationDays}
              onChange={handleChange}
            >
              <option value="5">🚀 5 days (Express +$50)</option>
              <option value="7">⭐ 7 days (Standard)</option>
              <option value="10">🎨 10 days (Detailed Work)</option>
              <option value="14">👑 14 days (Complex Design)</option>
            </select>
            <small style={{color: '#666', marginTop: '5px', display: 'block'}}>
              📅 Estimated delivery: {getDeliveryDate(formData.customizationDays)}
            </small>
          </div>

          <div className="form-group">
            <label>🎨 Special Requests & Design Notes</label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              rows="4"
              placeholder="Tell us about your design preferences, stone choices, engraving, metal type preferences, etc."
            />
          </div>

          {formData.weight && formData.weight > 0 && (
            <div className="total-price">
              <div style={{fontSize: '1.2rem', fontWeight: 'bold'}}>
                💰 Estimated Price: <span className="price-highlight">${calculatePrice(formData.weight)}</span>
              </div>
              <div style={{marginTop: '10px', fontSize: '0.9rem', color: '#666'}}>
                📦 Delivery: {getDeliveryDate(formData.customizationDays)}
              </div>
              <div style={{marginTop: '5px', fontSize: '0.8rem', color: '#999'}}>
                * Final price may vary based on design complexity
              </div>
            </div>
          )}

          <div className="form-buttons">
            <button type="submit" disabled={isSubmitting} style={{background: 'linear-gradient(135deg, #d4af37, #b8941f)'}}>
              {isSubmitting ? '🔄 Sending to Our Jewelers...' : '✨ Submit Custom Order'}
            </button>
            <button type="button" onClick={onClose} style={{background: '#6c757d'}}>
              Cancel
            </button>
          </div>
        </form>

        <div style={{
          marginTop: '20px',
          padding: '15px',
          background: '#f8f9fa',
          borderRadius: '8px',
          textAlign: 'center',
          fontSize: '0.9rem',
          color: '#666'
        }}>
          <p>💍 <strong>What happens next?</strong></p>
          <p>1. Our jewelers will contact you within 24 hours</p>
          <p>2. We'll discuss your design in detail</p>
          <p>3. You'll receive a final quotation</p>
          <p>4. Production begins after your approval</p>
        </div>
      </div>
    </div>
  );
};

export default InquiryForm;