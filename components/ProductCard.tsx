
import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useAppContext } from '../hooks/useAppContext';
import { CURRENCY_SYMBOL } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useAppContext();

  return (
    <div className="group relative flex flex-col bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-w-1 aspect-h-1 bg-gray-200">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-center object-cover"
          />
        </div>
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="text-md font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
            {product.name}
          </h3>
          <p className="mt-2 text-sm text-gray-500 flex-grow">{product.category}</p>
          <p className="mt-3 text-lg font-bold text-gray-900">
            {CURRENCY_SYMBOL}{product.price.toLocaleString('en-IN')}
          </p>
        </div>
      </Link>
      <div className="p-4 pt-0">
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-blue-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
