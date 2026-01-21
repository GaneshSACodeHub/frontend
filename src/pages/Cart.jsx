import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity } = useCart();

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
                <Link to="/" className="text-primary hover:underline underline-offset-4">Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-primary">Shopping Cart</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {cart.map(item => (
                        <div key={item.id} className="flex flex-col sm:flex-row items-center bg-white p-4 rounded-lg shadow-sm">
                            <img src={item.imageUrl} alt={item.name} className="w-24 h-32 object-cover rounded-md mb-4 sm:mb-0 sm:mr-6" />
                            <div className="flex-1 text-center sm:text-left">
                                <h3 className="text-lg font-semibold">{item.name}</h3>
                                <p className="text-gray-500">{item.size}</p>
                                <div className="text-primary font-bold mt-2">${item.price}</div>
                            </div>
                            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                                <input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                    className="w-16 border rounded p-1 text-center"
                                />
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-500 hover:text-red-700 p-2"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-secondary p-6 rounded-lg h-fit">
                    <h3 className="text-xl font-bold mb-4">Order Summary</h3>
                    <div className="flex justify-between mb-2">
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mb-4 font-bold text-lg border-t pt-2 border-gray-300">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <Link to="/checkout" className="block w-full bg-primary text-white text-center py-3 rounded-lg hover:bg-gray-800 transition">
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
