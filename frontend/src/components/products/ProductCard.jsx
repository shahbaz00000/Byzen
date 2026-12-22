import { useState } from 'react'
import { Package, ShoppingCart } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthHooks } from '../../hooks/authHooks.js'
import ErrorMessage from '../error/Error.jsx'
import { toast } from "react-toastify";
import { useDispatch } from 'react-redux'
import { addCartItem } from '../../pages/customer/cartSlice.js'


const ProductCard = ({ product, showCartAction = false }) => {
  const { accessToken, isLoggedIn } = AuthHooks()
  const navigate = useNavigate()

  
  const image = product?.images?.[0]
  const imageUrl = typeof image === 'string' ? image : image?.urls
  const title = product?.title || product?.name || 'Untitled product'
  const price = Number(product?.price)
  const category =
    typeof product?.category === 'object' ? product.category?.name : product?.category
  const inStock = Number(product?.stock) > 0

  // handle add to cart state and api call
  const [addingToCart, setAddingToCart] = useState(false)
  const [cartMessage, setCartMessage] = useState('');
  const [error, setError] = useState(null);

  const dispatch = useDispatch();

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      navigate('/login')
      return
    }
    setAddingToCart(true)
    setCartMessage('')
    try {
      const response = await fetch(`http://localhost:3000/api/v1/customer/cart/${product._id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ quantity: 1 }),
      })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.errorMessage || data.message || 'Could not add this product to your cart.')
      }
      dispatch(addCartItem({ product, quantity: 1 }))
      toast.success('Product added to cart successfully!', {
        position: "top-right",
        autoClose: 3000,
      });
      setCartMessage('Added to cart')
      setError(null);
    } catch (error) {
      toast.error('Failed to add product to cart.', {
        position: "top-right",
        autoClose: 3000,
      });
      setCartMessage(error.message || 'Could not add this product to your cart.');
      setError(error.message || 'Could not add this product to your cart.');
    } finally {
      setAddingToCart(false)
    }
  }

  return (
    <article className="group flex h-full max-h-[280px] flex-col overflow-hidden rounded-lg border border-[#e8e9e6] bg-white p-1.5 transition duration-200 hover:border-[#b8c5a8] hover:shadow-[0_6px_16px_rgba(27,54,43,0.09)]">
    {error && <ErrorMessage errorMessage={error} />}
     
      <div className="relative aspect-square overflow-hidden rounded-md bg-[#f7f8f6] p-2">
         <Link to={`/products/show/${product._id}`}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="size-full object-contain mix-blend-multiply transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-[#a6ada2]">
            <Package size={36} strokeWidth={1.4} aria-hidden="true" />
          </div>
        )}
        </Link>
        {category && (
          <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded bg-white/95 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#52644f] shadow-sm">
            {category}
          </span>
        )}
        {Number(product?.stock) <= 0 && (
          <span className="absolute bottom-2 left-2 rounded bg-[#fff3f0] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#a44435]">
            Sold out
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-2">
        {product?.brand && (
          <p className="truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7b8c70]">
            {product.brand}
          </p>
        )}
        <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-[#252a25]" title={title}>
          {title}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-1.5 pt-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight text-[#173c31]">
              {Number.isFinite(price) ? `Rs ${price.toFixed(2)}` : 'Price unavailable'}
            </p>
            {Number.isFinite(Number(product?.stock)) && (
              <span className="text-[10px] font-medium text-[#7b8179]">
                {inStock ? `${product.stock} left` : 'Unavailable'}
              </span>
            )}
          </div>
          {showCartAction && (
            <button
              type="button"
              onClick={() => handleAddToCart()}
              disabled={!inStock || addingToCart}
              aria-label={`Add ${title} to cart`}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-[#173c31] px-2.5 text-[10px] font-semibold whitespace-nowrap text-white transition hover:bg-[#245744] disabled:cursor-not-allowed disabled:bg-[#c9d0c5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c]"
            >
              <ShoppingCart size={13} aria-hidden="true" />
              {addingToCart ? 'Adding...' : 'Add to cart'}
            </button>
          )}
        </div>
        {showCartAction && cartMessage && (
          <p className="mt-1 text-right text-[10px] text-[#52644f]" role="status" aria-live="polite">
            {cartMessage}
          </p>
        )}
      </div>
      
    </article>
  )
}

export default ProductCard
