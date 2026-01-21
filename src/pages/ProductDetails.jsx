import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        // In real app, fetch from backend. Here using demo logic or fetch.
        fetch(`http://localhost:8080/api/products/${id}`)
            .then(res => {
                if (!res.ok) throw new Error("Not found");
                return res.json();
            })
            .then(data => setProduct(data))
            .catch(() => {
                // Fallback demo data
                setProduct({ id, name: "Demo Product", price: 99.99, size: "M", description: "Premium quality fabric.", imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500" });
            });
    }, [id]);

    if (!product) return <div className="text-center py-20">Loading...</div>;

    return (
        <div className="container mx-auto px-4 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="rounded-xl overflow-hidden shadow-lg">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                    <span className="text-gray-500 mb-2 uppercase tracking-wide">Luxury Collection</span>
                    <h1 className="text-4xl font-bold mb-4 text-primary">{product.name}</h1>
                    <p className="text-2xl font-semibold mb-6">${product.price}</p>
                    <div className="mb-6">
                        <span className="font-bold mr-2">Size:</span>
                        <span className="px-3 py-1 bg-gray-100 rounded-full">{product.size}</span>
                    </div>
                    <p className="text-gray-600 mb-8 leading-relaxed">{product.description || "Experience the finest quality with this elegant piece, designed to make you stand out."}</p>

                    <button
                        onClick={() => addToCart(product)}
                        className="flex items-center justify-center space-x-2 bg-primary text-white py-4 px-8 rounded-lg font-bold hover:bg-gray-800 transition"
                    >
                        <Plus size={24} />
                        <span>Add to Cart</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
