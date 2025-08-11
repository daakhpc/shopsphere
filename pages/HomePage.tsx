
import React from 'react';
import ProductCard from '../components/ProductCard';
import { useAppContext } from '../hooks/useAppContext';

const HomePage: React.FC = () => {
  const { products } = useAppContext();

  return (
    <div>
      <div className="bg-blue-500 rounded-lg p-8 mb-8 text-white text-center">
        <h1 className="text-4xl font-bold mb-2">Welcome to ShopSphere!</h1>
        <p className="text-lg">Your one-stop shop for everything you need.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
