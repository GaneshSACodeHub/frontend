import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cart, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        customerName: '',
        address: '',
        phoneNumber: '',
        deliveryDate: ''
    });
    const [loading, setLoading] = useState(false);

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const orderData = {
            ...formData,
            orderDetails: JSON.stringify(cart),
            status: 'PENDING'
        };

        try {
            const response = await fetch('http://localhost:8080/api/orders/place', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            if (response.ok) {
                alert('Order placed successfully! Confirmation sent to admin.');
                clearCart();
                navigate('/');
            } else {
                alert('Failed to place order.');
            }
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <h1 className="text-3xl font-bold mb-8 text-center text-primary">Checkout</h1>
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-md">
                <div>
                    <label className="block text-gray-700 mb-2">Full Name</label>
                    <input required type="text" name="customerName" onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>
                <div>
                    <label className="block text-gray-700 mb-2">Address</label>
                    <textarea required name="address" onChange={handleChange} rows="3" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"></textarea>
                </div>
                <div>
                    <label className="block text-gray-700 mb-2">Phone Number</label>
                    <input required type="tel" name="phoneNumber" onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>
                <div>
                    <label className="block text-gray-700 mb-2">Preferred Delivery Date</label>
                    <input required type="date" name="deliveryDate" onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>

                <div className="pt-4 border-t">
                    <div className="flex justify-between text-xl font-bold mb-6">
                        <span>Total Amount</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-white py-4 rounded-lg font-bold hover:bg-gray-800 transition disabled:bg-gray-400"
                    >
                        {loading ? 'Processing...' : 'Place Order'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Checkout;
