
import React from 'react';
import { NavLink } from 'react-router-dom';

const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const PackageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>;

const AdminSidebar: React.FC = () => {
    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700 rounded-lg transition-colors duration-200 ${isActive ? 'bg-gray-700' : ''}`;

    return (
        <div className="w-64 bg-gray-800 text-white flex flex-col">
            <div className="flex items-center justify-center h-16 border-b border-gray-700">
                <h1 className="text-2xl font-bold text-blue-400">ShopSphere</h1>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                <NavLink to="/admin/dashboard" className={navLinkClasses}>
                    <HomeIcon />
                    <span className="ml-3">Dashboard</span>
                </NavLink>
                <NavLink to="/admin/products" className={navLinkClasses}>
                    <PackageIcon />
                    <span className="ml-3">Products</span>
                </NavLink>
            </nav>
            <div className="px-4 py-4 border-t border-gray-700">
                 <NavLink to="/" className="flex items-center px-4 py-3 text-gray-200 hover:bg-gray-700 rounded-lg transition-colors duration-200">
                    <span className="ml-3">Back to Store</span>
                </NavLink>
            </div>
        </div>
    );
};

export default AdminSidebar;
