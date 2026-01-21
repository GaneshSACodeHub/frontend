import React, { useState } from 'react';

const Admin = () => {
    const [secret, setSecret] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [product, setProduct] = useState({
        name: '', price: '', size: 'M', offer: '', imageUrl: '', description: ''
    });

    const checkAuth = () => {
        if (secret === 'mySecretKey123') {
            setIsAuthenticated(true);
        } else {
            alert('Invalid Secret Key');
        }
    };

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8080/api/products/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Admin-Secret': secret
                },
                body: JSON.stringify(product)
            });

            if (response.ok) {
                alert('Product added successfully!');
                setProduct({ name: '', price: '', size: 'M', offer: '', imageUrl: '', description: '' });
            } else {
                alert('Failed to add product');
            }
        } catch (error) {
            console.error(error);
            alert('Error connecting to server');
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="container mx-auto px-4 py-20 flex justify-center">
                <div className="bg-white p-8 rounded-lg shadow-md max-w-sm w-full">
                    <h2 className="text-2xl font-bold mb-4 text-center">Admin Access</h2>
                    <input
                        type="password"
                        placeholder="Enter Secret Key"
                        value={secret}
                        onChange={(e) => setSecret(e.target.value)}
                        className="w-full p-3 border rounded mb-4"
                    />
                    <button onClick={checkAuth} className="w-full bg-primary text-white py-2 rounded font-bold">Access</button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <h1 className="text-3xl font-bold mb-8 text-center text-primary">Upload New Product</h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md space-y-4">
                <input required name="name" placeholder="Product Name" value={product.name} onChange={handleChange} className="w-full p-3 border rounded" />
                <div className="grid grid-cols-2 gap-4">
                    <input required name="price" type="number" placeholder="Price" value={product.price} onChange={handleChange} className="w-full p-3 border rounded" />
                    <select name="size" value={product.size} onChange={handleChange} className="w-full p-3 border rounded">
                        {['S', 'M', 'L', 'XL', 'XXL'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
                <input name="offer" placeholder="Offer (e.g., 10% OFF)" value={product.offer} onChange={handleChange} className="w-full p-3 border rounded" />
                <input required name="imageUrl" placeholder="Image URL" value={product.imageUrl} onChange={handleChange} className="w-full p-3 border rounded" />
                <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange} rows="3" className="w-full p-3 border rounded"></textarea>

                <button type="submit" className="w-full bg-primary text-white py-3 rounded font-bold hover:bg-gray-800 transition">Upload Product</button>
            </form>
        </div>
    );
};

export default Admin;
