
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import useRazorpay from '../hooks/useRazorpay';
import { CURRENCY_SYMBOL } from '../constants';
import type { User } from '../types';

const CheckoutPage: React.FC = () => {
  const { cart, clearCart, showNotification } = useAppContext();
  const { processPayment } = useRazorpay();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [user, setUser] = useState<User>({
      name: '',
      email: '',
      contact: '',
      address: ''
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setUser(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    processPayment(
      subtotal,
      user,
      (paymentId) => {
        showNotification(`Payment successful! ID: ${paymentId}`, 'success');
        clearCart();
        navigate('/success', { state: { orderId: paymentId } });
      },
      (error) => {
        console.error('Razorpay Error:', error);
        showNotification('Payment failed. Please try again.', 'error');
        setIsProcessing(false);
      }
    );
  };
  
  if (cart.length === 0 && !isProcessing) {
     navigate('/');
     return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
        <form onSubmit={handlePayment} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" id="name" name="name" value={user.name} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" id="email" name="email" value={user.email} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
          </div>
          <div>
            <label htmlFor="contact" className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input type="tel" id="contact" name="contact" value={user.contact} onChange={handleInputChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Shipping Address</label>
            <textarea id="address" name="address" value={user.address} onChange={handleInputChange} rows={3} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required></textarea>
          </div>
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            {isProcessing ? 'Processing...' : `Pay ${CURRENCY_SYMBOL}${subtotal.toLocaleString('en-IN')}`}
          </button>
        </form>
      </div>
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center">
              <div className="flex items-center">
                <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md object-cover mr-4" />
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                </div>
              </div>
              <p className="font-semibold">{CURRENCY_SYMBOL}{(item.price * item.quantity).toLocaleString('en-IN')}</p>
            </div>
          ))}
        </div>
        <hr className="my-6" />
        <div className="flex justify-between font-bold text-xl">
          <span>Total</span>
          <span>{CURRENCY_SYMBOL}{subtotal.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
