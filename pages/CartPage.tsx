
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { CURRENCY_SYMBOL } from '../constants';
import type { CartItem } from '../types';

const CartItemRow: React.FC<{ item: CartItem }> = ({ item }) => {
  const { updateCartQuantity, removeFromCart } = useAppContext();

  return (
    <div className="flex items-center py-4 border-b border-gray-200">
      <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
      <div className="flex-grow ml-4">
        <Link to={`/product/${item.id}`} className="font-semibold text-gray-800 hover:text-blue-600">{item.name}</Link>
        <p className="text-sm text-gray-500">{CURRENCY_SYMBOL}{item.price.toLocaleString('en-IN')}</p>
        <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 text-sm font-medium mt-1">Remove</button>
      </div>
      <div className="flex items-center space-x-2">
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) => updateCartQuantity(item.id, parseInt(e.target.value, 10))}
          className="w-16 text-center border border-gray-300 rounded-md"
        />
      </div>
      <div className="w-24 text-right font-semibold text-gray-800">
        {CURRENCY_SYMBOL}{(item.price * item.quantity).toLocaleString('en-IN')}
      </div>
    </div>
  );
};

const CartPage: React.FC = () => {
  const { cart } = useAppContext();
  const navigate = useNavigate();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link to="/" className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 md:p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Shopping Cart</h1>
      <div className="space-y-4">
        {cart.map(item => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </div>
      <div className="mt-8 flex justify-end">
        <div className="w-full md:w-1/3">
          <div className="flex justify-between font-semibold text-lg text-gray-800">
            <span>Subtotal</span>
            <span>{CURRENCY_SYMBOL}{subtotal.toLocaleString('en-IN')}</span>
          </div>
          <p className="text-sm text-gray-500 mt-2">Shipping and taxes calculated at checkout.</p>
          <button
            onClick={() => navigate('/checkout')}
            className="w-full mt-4 bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
