import React, { createContext, useContext, useState } from 'react';

const ProductContext = createContext();

const initialProducts = [
  { id: '1', barcode: '123456', name: 'Milk 1L', price: 2.50, category: 'Dairy' },
  { id: '2', barcode: '654321', name: 'Bread', price: 1.20, category: 'Bakery' },
  { id: '3', barcode: '111222', name: 'Eggs (Dozen)', price: 3.00, category: 'Dairy' },
];

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const findByBarcode = (barcode) => {
    return products.find(p => p.barcode === barcode);
  };

  const removeProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, findByBarcode, removeProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
