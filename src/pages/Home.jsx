import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('All');

    useEffect(() => {
        fetch('http://localhost:8080/api/products/all')
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setFilteredProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch products", err);
                // Fallback data for demo if backend is down
                const demoData = [
                    { id: 1, name: "Floral Summer Dress", price: 49.99, size: "M", offer: "new", imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500" },
                    { id: 2, name: "Elegant Evening Gown", price: 129.99, size: "L", offer: "10% OFF", imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500" },
                    { id: 3, name: "Casual Maxi Dress", price: 79.99, size: "S", offer: "", imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500" },
                    { id: 4, name: "Cocktail Party Dress", price: 89.99, size: "M", offer: "", imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500" },
                ];
                setProducts(demoData);
                setFilteredProducts(demoData);
                setLoading(false);
            });
    }, []);

    const handleSearch = (query) => {
        filterData(query, selectedSize);
    };

    const handleSizeFilter = (size) => {
        setSelectedSize(size);
        filterData('', size); // Note: this logic simplifies search + filter combination
    };

    const filterData = (query, size) => {
        let filtered = products;
        if (size && size !== 'All') {
            filtered = filtered.filter(p => p.size === size);
        }
        if (query) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
        }
        setFilteredProducts(filtered);
    };

    if (loading) return <div className="text-center py-20">Loading luxury pieces...</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Discover Elegance</h1>
                <p className="text-gray-500 mb-8">Curated collection of premium dresses for every occasion.</p>
                <SearchBar onSearch={handleSearch} />

                <div className="flex justify-center space-x-2 mt-4">
                    {['All', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                        <button
                            key={size}
                            onClick={() => handleSizeFilter(size)}
                            className={`px-4 py-2 rounded-full border transition-all ${selectedSize === size ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-300 hover:border-primary'}`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Home;
