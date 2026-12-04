import { useRef } from 'react'
import { ArrowRight, PackagePlus, Upload } from 'lucide-react'
import {SellerProductHooks} from '../../hooks/sellerProductHooks.js'
import { useState, useEffect } from 'react'

const CreateProduct = () => {

  const { handleCreateProduct } = SellerProductHooks();

  const titleRef = useRef()
  const descriptionRef = useRef()
  const priceRef = useRef()
  const discountRef = useRef()
  const imageRef = useRef()
  const categoryRef = useRef()
  const stockRef = useRef()
  const brandRef = useRef()

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = new FormData();
    productData.append('title', titleRef.current.value);
    productData.append('description', descriptionRef.current.value);
    productData.append('price', priceRef.current.value);
    productData.append('discount', discountRef.current.value);
    productData.append('images', imageRef.current.files?.[0]);
    productData.append('category', categoryRef.current.value);
    productData.append('stock', stockRef.current.value);
    productData.append('brand', brandRef.current.value);

    await handleCreateProduct(productData);
    
  }

  // Fetch categories when the component mounts
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const handleGetCategories = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/v1/seller/categories', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          }
        });
        const data = await res.json();
        console.log("Fetched Categories Response:", data); // Log the response for debugging
        if (!res.ok) {
          throw new Error(data.errorMessage || "An error occurred while fetching categories.");
        }
        setCategories(data.categories || []);
      } catch (error) {
        console.error("Error occurred while fetching categories:", error);
      }
    };

    handleGetCategories();
  }, []);

  const inputClass =
    'mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#9aa69c] focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25'
  const labelClass = 'block text-sm font-semibold text-[#29483c]'

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#f5f7f1] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_rgba(27,54,43,0.12)]">
        <header className="relative overflow-hidden bg-[#173c31] px-6 py-8 text-white sm:px-10 sm:py-9">
          <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full border-[32px] border-white/5" />
          <div className="relative flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#d9f36a] text-[#173c31]">
              <PackagePlus size={23} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#cfe0c5]">
                Seller dashboard
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
                Create a new product
              </h1>
            </div>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="px-6 py-8 sm:px-10 sm:py-10">
          <div className="grid gap-5 lg:grid-cols-2">
            <label className={labelClass}>
              Product name
              <input
                type="text"
                name="title"
                placeholder="Enter product name"
                ref={titleRef}
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Brand
              <input
                type="text"
                name="brand"
                placeholder="Enter brand name"
                ref={brandRef}
                className={inputClass}
              />
            </label>

            <label className={`${labelClass} lg:col-span-2`}>
              Description
              <textarea
                name="description"
                placeholder="Describe the product, key features and materials"
                ref={descriptionRef}
                className={`${inputClass} min-h-28 resize-y`}
                required
              />
            </label>

           <label className={labelClass}>
              Category
              <select
                name="category"
                ref={categoryRef}
                className={inputClass}
                defaultValue=""
                required
              >
                {categories.length > 0 ? (
                  <>
                    <option value="" disabled>Select a category</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </>
                ) : (
                  <option value="" disabled>No categories available</option>
                )}
              </select>
            </label>
            <label className={labelClass}>
              Stock
              <input
                type="number"
                name="stock"
                placeholder="Available quantity"
                min="0"
                ref={stockRef}
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Price
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-[22px] text-sm font-medium text-[#718078]">$</span>
                <input
                  type="number"
                  name="price"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  ref={priceRef}
                  className={`${inputClass} pl-8`}
                  required
                />
              </div>
            </label>

            <label className={labelClass}>
              Discount
              <div className="relative">
                <input
                  type="number"
                  name="discount"
                  placeholder="0"
                  min="0"
                  max="100"
                  ref={discountRef}
                  className={`${inputClass} pr-10`}
                />
                <span className="pointer-events-none absolute right-4 top-[22px] text-sm font-medium text-[#718078]">%</span>
              </div>
            </label>

            <label className={`${labelClass} lg:col-span-2`}>
              Product image
              <span className="mt-2 flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#cbd5c5] bg-[#fafbf8] px-4 text-center transition hover:border-[#789a37] hover:bg-[#f6f8ef]">
                <Upload size={21} className="mb-2 text-[#789a37]" aria-hidden="true" />
                <span className="text-sm text-[#29483c]">Choose an image to upload</span>
                <span className="mt-1 text-xs font-normal text-[#8a988f]">PNG or JPG</span>
                <input
                  type="file"
                  name="images"
                  accept="image/png,image/jpeg,image/webp"
                  ref={imageRef}
                  className="sr-only"
                  required
                />
              </span>
            </label>
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#edf0e8] pt-6 sm:flex-row sm:justify-end">
            <button
              type="reset"
              className="h-12 rounded-xl border border-[#dfe5da] px-6 text-sm font-semibold text-[#29483c] transition hover:bg-[#f5f7f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c]"
            >
              Clear
            </button>
            <button
              type="submit"
              className="group flex h-12 items-center justify-center gap-2 rounded-xl bg-[#173c31] px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#245744] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c]"
            >
              Create product
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}

export default CreateProduct