import React from 'react'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {AuthHooks} from '../../hooks/authHooks.js'
import { useState } from 'react'
import ProductDetailCard from '../../components/products/ProductDetailCard.jsx'
import Loading from '../../components/loading/Loading.jsx'
import ErrorMessage from '../../components/error/Error.jsx'


const ShowCustomerProduct = () => {
    const { productId } = useParams(); // Get the productId from the URL parameters
    const { accessToken } = AuthHooks(); // Get the access token from the AuthHooks

    const [product, setProduct] = useState(null); // State to hold the product details
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        // Fetch product details using the productId
        const fetchProductDetails = async () => {
            try {
            setLoading(true)
            setError('')
            const response = await fetch(`http://localhost:3000/api/v1/customer/products/${productId}`,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    "Authorization": `Bearer ${accessToken}` // Include the token in the request headers
                },
            });
            const data = await response.json();
            console.log('Fetched product details:', data); // Log the fetched product details for debugging
            if (!response.ok) {
                throw new Error('Failed to fetch product details');
            }
            setProduct(data.product);
            }catch (error) {
                console.error('Error fetching product details:', error);
                setError(error.message || 'Failed to fetch product details')
            } finally {
                setLoading(false)
            }
        };

        fetchProductDetails();
    }, [accessToken, productId]);

    return (
        <main className="min-h-[calc(100vh-76px)] bg-[#f7f8f6] px-4 py-6 sm:px-6 sm:py-10">
            {loading ? (
                <Loading />
            ) : error ? (
                <ErrorMessage errorMessage={error} />
            ) : product ? (
                <ProductDetailCard product={product} />
            ) : null}
        </main>
    )
}

export default ShowCustomerProduct