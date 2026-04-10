import React, { createContext, useContext, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const BillingContext = createContext();

export const BillingProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [history, setHistory] = useState([]);

  const scanOrAddProduct = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: product.id, product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      setCart((prev) => prev.filter(item => item.id !== id));
    } else {
      setCart((prev) => prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
    }
  };

  const checkout = () => {
    if (cart.length === 0) return null;
    const totalAmount = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const bill = {
      id: uuidv4(),
      items: [...cart],
      totalAmount,
      date: new Date(),
    };
    setHistory([...history, bill]);
    setCart([]);
    return bill;
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <BillingContext.Provider value={{ cart, history, scanOrAddProduct, updateQuantity, checkout, cartTotal }}>
      {children}
    </BillingContext.Provider>
  );
};

export const useBilling = () => useContext(BillingContext);
