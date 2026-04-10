import React, { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { Package, Trash2, Plus } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

const Products = () => {
  const { products, removeProduct, addProduct } = useProducts();
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Smart Add Feature Fields
  const location = useLocation();
  const navigate = useNavigate();
  const [newBarcode, setNewBarcode] = useState('');
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState('');

  useEffect(() => {
    if (location.state?.initialBarcode) {
      setNewBarcode(location.state.initialBarcode);
      setShowAddForm(true);
      // clear the state so a refresh doesn't trigger it again
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const handleSmartAdd = (e) => {
    e.preventDefault();
    if (!newBarcode || !newName || !newPrice) return;

    addProduct({
      id: uuidv4(),
      barcode: newBarcode,
      name: newName,
      price: parseFloat(newPrice),
      category: newCategory || 'Uncategorized'
    });

    setShowAddForm(false);
    setNewBarcode('');
    setNewName('');
    setNewPrice('');
    setNewCategory('');
  };

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Products Inventory</h1>
        <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)} style={{ padding: '0.5rem 1rem' }}>
          <Plus size={20} /> Add
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSmartAdd} className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', border: '1px solid var(--primary)' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Save New Product</h2>
          <input className="input-field" placeholder="Barcode *" value={newBarcode} onChange={e => setNewBarcode(e.target.value)} required />
          <input className="input-field" placeholder="Product Name *" value={newName} onChange={e => setNewName(e.target.value)} required />
          <input className="input-field" type="number" step="0.01" placeholder="Price *" value={newPrice} onChange={e => setNewPrice(e.target.value)} required />
          <input className="input-field" placeholder="Category (Optional)" value={newCategory} onChange={e => setNewCategory(e.target.value)} />
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button type="button" className="btn-secondary" style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--text-main)' }} onClick={() => setShowAddForm(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Save to Database</button>
          </div>
        </form>
      )}

      <div style={{ display: 'grid', gap: '1rem' }}>
        {products.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No products in database.</p>
        ) : (
          products.map(product => (
            <div key={product.id} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.5rem', background: 'var(--surface-alt)', borderRadius: '0.5rem' }}>
                  <Package color="var(--primary)" />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{product.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Barcode: {product.barcode} | {product.category}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ fontWeight: 700, fontSize: '1.125rem' }}>${product.price.toFixed(2)}</div>
                <button onClick={() => removeProduct(product.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444' }}>
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default Products;
