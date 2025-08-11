
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const OrderSuccessPage: React.FC = () => {
    const location = useLocation();
    const orderId = location.state?.orderId;

    return (
        <div className="text-center bg-white p-12 rounded-xl shadow-lg">
            <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
                <svg className="h-16 w-16 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Order Placed Successfully!</h1>
            <p className="text-gray-600 mt-4 text-lg">Thank you for your purchase. Your order is being processed.</p>
            {orderId && (
                <p className="text-gray-500 mt-2">
                    Your Payment ID is: <span className="font-semibold text-gray-700">{orderId}</span>
                </p>
            )}
            <div className="mt-8">
                <Link 
                    to="/" 
                    className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
};

export default OrderSuccessPage;
