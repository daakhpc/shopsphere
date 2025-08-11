
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const Header: React.FC = () => {
    const { cart } = useAppContext();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="bg-white shadow-md sticky top-0 z-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-2xl font-bold text-blue-600">
                            ShopSphere
                        </Link>
                    </div>
                    <nav className="hidden md:flex md:space-x-8">
                        <NavLink to="/" className={({ isActive }) => `text-gray-500 hover:text-gray-900 font-medium ${isActive ? 'text-blue-600' : ''}`}>
                            Home
                        </NavLink>
                        <NavLink to="/admin/dashboard" className="text-gray-500 hover:text-gray-900 font-medium">
                            Seller Zone
                        </NavLink>
                    </nav>
                    <div className="flex items-center">
                        <Link to="/cart" className="relative text-gray-500 hover:text-gray-900">
                            <CartIcon />
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
