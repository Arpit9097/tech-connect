import React, { useState } from 'react';
import { useBilling } from '../context/BillingContext';
import { useProducts } from '../context/ProductContext';
import { ShoppingCart, Plus, Minus, Trash2, Code, Camera, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BarcodeScanner from '../components/BarcodeScanner';

const PosScreen = () => {
  const { cart, scanOrAddProduct, updateQuantity, checkout, cartTotal } = useBilling();
  const { findByBarcode } = useProducts();
  const [barcodeInput, setBarcodeInput] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const navigate = useNavigate();

  const handleBarcodeSubmit = (barcodeValue) => {
    if (!barcodeValue.trim()) return;

    const product = findByBarcode(barcodeValue.trim());
    if (product) {
      scanOrAddProduct(product);
      setBarcodeInput('');
      // Vibrate if supported
      if (navigator.vibrate) navigator.vibrate(100);
    } else {
      setIsCameraActive(false);
      navigate('/products', { state: { initialBarcode: barcodeValue.trim() } });
    }
  };

  const handleScan = (e) => {
    e?.preventDefault();
    handleBarcodeSubmit(barcodeInput);
  };

  const handleCheckout = () => {
    const bill = checkout();
    if (bill) {
      alert(`Checkout successful!\nTotal: $${bill.totalAmount.toFixed(2)}\nItems: ${bill.items.length}`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '1.5rem', gap: '1rem', position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Point of Sale</h1>
        <button 
          onClick={() => setIsCameraActive(true)}
          className="btn-primary" 
          style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', borderRadius: '1rem' }}
        >
          <Camera size={20} /> Camera
        </button>
      </div>

      {/* Barcode Scanner Input */}
      <form onSubmit={handleScan} className="glass-card" style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
        <input 
          type="text" 
          value={barcodeInput}
          onChange={(e) => setBarcodeInput(e.target.value)}
          placeholder="Manual Entry..." 
          className="input-field" 
        />
        <button type="submit" className="btn-primary">
          <Code size={20} /> <span style={{display: 'none', '@media (min-width: 600px)': {display: 'inline'}}}>Add</span>
        </button>
      </form>

      {/* Cart Items Area */}
      <div className="glass-card" style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {cart.length === 0 ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            <ShoppingCart size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
            <p>Cart is empty. Scan an item.</p>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{item.product.name}</div>
                <div style={{ color: 'var(--primary)', fontWeight: 700 }}>${(item.product.price * item.quantity).toFixed(2)}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {item.quantity === 1 ? (
                  <button onClick={() => updateQuantity(item.id, 0)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444' }}>
                    <Trash2 size={20} />
                  </button>
                ) : (
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: 'var(--surface-alt)', border: 'none', borderRadius: '4px', padding: '4px', cursor: 'pointer' }}>
                    <Minus size={16} />
                  </button>
                )}
                
                <span style={{ fontWeight: 600, width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: 'var(--surface-alt)', border: 'none', borderRadius: '4px', padding: '4px', cursor: 'pointer' }}>
                  <Plus size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Checkout Area */}
      <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>${cartTotal.toFixed(2)}</div>
        </div>
        <button 
          onClick={handleCheckout} 
          disabled={cart.length === 0}
          className="btn-secondary" 
          style={{ padding: '1rem 2rem', fontSize: '1.125rem', opacity: cart.length === 0 ? 0.5 : 1 }}
        >
          Checkout
        </button>
      </div>

      {/* Fullscreen Camera Modal overlay */}
      {isCameraActive && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'var(--bg-color)', zIndex: 100, 
          display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--surface)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Scan Barcode</h2>
            <button onClick={() => setIsCameraActive(false)} style={{ background: 'none', border: 'none', color: 'var(--text-main)' }}>
              <X size={24} />
            </button>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', backgroundColor: '#000' }}>
            <BarcodeScanner 
              onScanSuccess={(decodedText) => {
                handleBarcodeSubmit(decodedText);
              }}
              onScanFailure={(err) => { }}
            />
          </div>
        </div>
      )}

    </div>
  );
};

export default PosScreen;
