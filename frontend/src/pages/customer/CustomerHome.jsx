import { useEffect, useState } from 'react'
import Loading from '../../components/loading/Loading';
import ErrorMessage from '../../components/error/Error';
import ProductCard from '../../components/products/ProductCard';
import HeroBanner from '../../components/products/HeroBanners';
import { useSearchParams } from 'react-router-dom';
import Category from './Category';


const CustomerHome = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [categories, setCategories] = useState([]);
    const [categoriesLoading, setCategoriesLoading] = useState(true);
    const [categoriesError, setCategoriesError] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = searchParams.get('search')?.trim() || '';
    const selectedCategory = searchParams.get('category') || '';
   
    useEffect(() => {
        const controller = new AbortController();
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError('');
                const params = new URLSearchParams();
                if (searchQuery) params.set('search', searchQuery);
                if (selectedCategory) params.set('category', selectedCategory);
                const queryString = params.toString();
                const response = await fetch(
                    `http://localhost:3000/api/v1/customer/products${queryString ? `?${queryString}` : ''}`,
                    { signal: controller.signal }
                );
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.errorMessage || data.message || 'Failed to fetch products');
                }
                setProducts(data.products);
            } catch (error) {
                if (error.name !== 'AbortError') {
                    setError(error.message || 'Failed to fetch products');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };
        
        fetchProducts();
        return () => controller.abort();
    }, [searchQuery, selectedCategory]);

    useEffect(() => {
        const controller = new AbortController();
        const fetchCategories = async () => {
            try {
                setCategoriesLoading(true);
                setCategoriesError('');
                const response = await fetch('http://localhost:3000/api/v1/seller/categories', {
                    signal: controller.signal,
                });
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.message || 'Failed to fetch categories');
                }
                if (!Array.isArray(data.categories)) {
                    throw new Error('The categories response was invalid');
                }
                setCategories(data.categories);
            } catch (error) {
                if (error.name !== 'AbortError') {
                    setCategoriesError(error.message || 'Failed to fetch categories');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCategoriesLoading(false);
                }
            }
        };

        fetchCategories();
        return () => controller.abort();
    }, []);

    const handleCategorySelect = (categoryId) => {
        setSearchParams((currentParams) => {
            const nextParams = new URLSearchParams(currentParams);
            if (categoryId) {
                nextParams.set('category', categoryId);
            } else {
                nextParams.delete('category');
            }
            return nextParams;
        });
    };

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
               <div id="products" className="relative scroll-mt-6">
                    <Category
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelect={handleCategorySelect}
                        loading={categoriesLoading}
                        error={categoriesError}
                        className="mb-5 2xl:absolute 2xl:right-full 2xl:top-0 2xl:mb-0 2xl:mr-3 2xl:w-40 2xl:max-h-[calc(100vh-7rem)] 2xl:overflow-y-auto"
                    />
                    {products.length === 0 ? (
                        <p className="rounded-2xl border border-[#e8ebe4] bg-white p-6 text-center text-sm text-[#718078]">
                            No products found. Try another category or search.
                        </p>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                            {products.map((product) => (
                                <div key={product._id} className="min-w-0">
                                    <ProductCard product={product} showCartAction />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    )}
    </>
  )
}

export default CustomerHome