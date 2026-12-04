import React from 'react'
import { useEffect } from 'react'
import { SellerProductHooks } from '../../hooks/sellerProductHooks.js'
import ProductCard from '../../components/products/ProductCard.jsx'
import Loading from '../../components/loading/Loading.jsx'
import Error from '../../components/error/Error.jsx'

const SellerHome = () => {
    const { handleGetProducts,products,loading,error } = SellerProductHooks();

    useEffect(() => {
        const fetchSellerProducts = async () => {
            try {
                await handleGetProducts();
            } catch (error) {
                console.error('Error fetching seller products:', error);
            }
        };

        fetchSellerProducts();
    }, [])
  return (
    <>
       {loading ? (
        <Loading/>
      ) : error ? (
        <Error error={error}/>
      ) : (
        <main className="min-h-[calc(100vh-76px)] bg-[#f7f8f6] px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h1 className="mb-5 text-2xl font-bold tracking-tight text-[#173c31] sm:text-3xl">
              Seller Products
            </h1>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => (
              <li key={product._id || product.id} className="min-w-0">
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
          </div>
        </main>
      )}
    </>
  )
}

export default SellerHome