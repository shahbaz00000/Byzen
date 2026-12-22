import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Package, ShoppingBag } from 'lucide-react'
import { AuthHooks } from '../../hooks/authHooks.js'
import ErrorMessage from '../../components/error/Error.jsx'
import Loading from '../../components/loading/Loading.jsx'
import { useDispatch } from 'react-redux'
import { getCartItems } from './cartSlice.js'
import {useSelector} from 'react-redux'

const Cart = () => {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()
  const [error, setError] = useState('')
  const { accessToken } = AuthHooks()

  const { cart, subTotal, total } = useSelector((state) => state.cart)
  console.log('Cart:', cart)
  console.log('SubTotal:', subTotal)
  console.log('Total:', total)

  const safeSubTotal = Number(subTotal) || 0
  const safeTotal = Number(total) || 0

  useEffect(() => {
    const fetchCart = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await fetch('http://localhost:3000/api/v1/customer/cart', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
        })
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.errorMessage || data.message || 'Could not fetch cart.')
        }

        dispatch(getCartItems(data))
      } catch (fetchError) {
        setError(fetchError.message || 'Could not fetch cart.')
      } finally {
        setLoading(false)
      }
    }

    fetchCart()
  }, [accessToken, dispatch])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return (
      <main className="min-h-[calc(100vh-76px)] bg-[#f7f8f6] px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <ErrorMessage errorMessage={error} />
        </div>
      </main>
    )
  }

  const items = cart?.items || []

  if (items.length === 0) {
    return (
      <main className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-[#f7f8f6] px-4 py-12">
        <div className="w-full max-w-lg rounded-2xl border border-[#e8e9e6] bg-white px-6 py-12 text-center shadow-sm sm:px-10">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#f1f5ed] text-[#526b48]">
            <ShoppingBag size={28} strokeWidth={1.7} aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-[#173c31]">Your cart is empty</h1>
          <p className="mt-2 text-sm leading-6 text-[#718078]">
            Browse our products and add something fresh to your cart.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#173c31] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245744] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c]"
          >
            Browse products
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#f7f8f6] px-4 py-6 sm:px-6 lg:py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#789a37]">Your selection</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#173c31]">Shopping cart</h1>
          <p className="mt-1 text-sm text-[#718078]">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[minmax(0,1fr)_320px] md:gap-7">
          <section aria-label="Cart items" className="space-y-10">
            {items.map((item, index) => {
              const product = item.product
              const image = product?.images?.[0]
              const imageUrl = typeof image === 'string' ? image : image?.urls
              const title = product?.title || product?.name || 'Product'
              const price = Number(product?.price) || 0
              const quantity = Number(item.quantity) || 0

              return (
                <article
                  key={product?._id || index}
                  className="flex gap-2 rounded-xl border border-[#e8e9e6] bg-white p-2 shadow-sm sm:gap-2.5"
                >
                  <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f7f8f6] p-1 sm:size-14">
                    {imageUrl ? (
                      <img src={imageUrl} alt={title} className="size-full object-contain" />
                    ) : (
                      <Package size={24} className="text-[#a6ada2]" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <h2 className="line-clamp-2 text-xs font-semibold leading-4 text-[#252a25] sm:text-[13px]">
                      {title}
                    </h2>
                    <p className="text-[11px] text-[#718078]">Quantity: {quantity}</p>
                    <p className="text-[11px] font-bold text-[#173c31]">
                      Rs {price.toFixed(2)}
                      <span className="ml-1 font-normal text-[#718078]">each</span>
                    </p>
                  </div>
                  <p className="shrink-0 self-center text-[11px] font-bold text-[#173c31] sm:text-xs">
                    Rs {(price * quantity).toFixed(2)}
                  </p>
                </article>
              )
            })}
          </section>

          <aside className="rounded-xl border border-[#e8e9e6] bg-white p-4 shadow-sm sm:p-5 md:sticky md:top-6">
            <h2 className="text-base font-bold text-[#173c31]">Cart summary</h2>
            <div className="mt-4 space-y-3 border-b border-[#edf0eb] pb-4 text-sm">
              <div className="flex justify-between gap-4 text-[#59645b]">
                <span>Subtotal</span>
                <span className="font-medium text-[#252a25]">Rs {safeSubTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between gap-4 text-[#59645b]">
                <span>Shipping</span>
                <span className="text-right text-xs text-[#718078]">Calculated at checkout</span>
              </div>
            </div>
            <div className="flex justify-between gap-4 pt-4 text-sm font-bold text-[#173c31]">
              <span>Total</span>
              <span>Rs {safeTotal.toFixed(2)}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-[#718078]">
              Shipping and any applicable fees are confirmed at checkout.
            </p>
            <Link
              to="/addresses"
              className="mt-6 block text-center text-sm font-semibold text-[#526b48] transition hover:text-[#173c31]"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default Cart
