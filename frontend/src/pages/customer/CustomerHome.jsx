import React from 'react'
import { useEffect } from 'react'
import Loading from '../../components/loading/Loading';
import ErrorMessage from '../../components/error/Error';
import ProductCard from '../../components/products/ProductCard';
import { useState } from 'react';
import HeroBanner from '../../components/products/HeroBanners';

const CustomerHome = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError('');
                const response = await fetch('http://localhost:3000/api/v1/customer/products');
                const data = await response.json();
                console.log('Fetched products:', data); // Log the fetched products for debugging
                if (!response.ok) {
                    throw new Error(data.errorMessage || 'Failed to fetch products');
                }
                setProducts(data.products);
            } catch (error) {
                console.error('Error fetching products:', error);
                setError(error || 'Failed to fetch products');
            } finally {
                setLoading(false);
            }
        };
        
        fetchProducts();
    }, []);

  return (
    <>
    {loading ? (
        <Loading />
    ) : error ? (
       <ErrorMessage errorMessage={error} />
    ) : (
        <main className="min-h-[calc(100vh-76px)] bg-[#f7f8f6] px-4 py-6 sm:px-6">
           <div className="mx-auto max-w-6xl">
               <div className="mb-6 sm:mb-8">
                   <HeroBanner />
               </div>
               <div id="products" className="scroll-mt-6">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                    {products.map((product) => (
                        <div key={product._id} className="min-w-0">
                            <ProductCard product={product} showCartAction />
                        </div>
                    ))}
                </div>
                </div>
            </div>
        </main>
    )}
    </>
  )
}

export default CustomerHome