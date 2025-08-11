
import { useEffect } from 'react';
import type { User } from '../types';
import { RAZORPAY_KEY_ID, CURRENCY } from '../constants';

interface RazorpayOptions {
    key: string;
    amount: number; // amount in the smallest currency unit
    currency: string;
    name: string;
    description: string;
    image: string;
    order_id?: string;
    handler: (response: any) => void;
    prefill: {
        name?: string;
        email?: string;
        contact?: string;
    };
    notes?: {
        address?: string;
    };
    theme: {
        color: string;
    };
}

declare global {
    interface Window {
        Razorpay: new (options: RazorpayOptions) => {
            open(): void;
        };
    }
}

const useRazorpay = () => {
    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const processPayment = (amountInRupees: number, user: User, onSuccess: (paymentId: string) => void, onFailure: (error: any) => void) => {
        if (!window.Razorpay) {
            onFailure('Razorpay SDK not loaded.');
            return;
        }

        const options: RazorpayOptions = {
            key: RAZORPAY_KEY_ID,
            amount: amountInRupees * 100, // Razorpay expects amount in paise
            currency: CURRENCY,
            name: 'ShopSphere',
            description: 'Test Transaction',
            image: 'https://picsum.photos/seed/logo/128/128', // Company Logo
            handler: function (response) {
                onSuccess(response.razorpay_payment_id);
            },
            prefill: {
                name: user.name,
                email: user.email,
                contact: user.contact,
            },
            notes: {
                address: user.address,
            },
            theme: {
                color: '#3B82F6', // blue-500
            },
        };

        try {
            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {
            onFailure(error);
        }
    };
    
    return { processPayment };
};

export default useRazorpay;
