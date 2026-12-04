import { ArrowLeft, Package, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

const ProductDetailCard = ({ product }) => {
  const image = product?.images?.[0]
  const imageUrl = typeof image === 'string' ? image : image?.urls
  const title = product?.title || product?.name || 'Untitled product'
  const price = Number(product?.price)
  const discountPrice = Number(product?.discountPrice)
  const stock = Number(product?.stock)
  const category =
    typeof product?.category === 'object' ? product.category?.name : product?.category
  const hasDiscount = Number.isFinite(discountPrice) && discountPrice > 0 && discountPrice < price
  const inStock = Number.isFinite(stock) ? stock > 0 : Boolean(product?.isActive)

  return (
    <article className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-[#e7ecdf] bg-white shadow-[0_18px_45px_rgba(27,54,43,0.10)]">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative min-h-[300px] bg-[#f5f7f1] p-5 sm:p-6 lg:min-h-[420px]">
          <Link
            to="/"
            className="absolute left-5 top-5 z-10 flex size-10 items-center justify-center rounded-full border border-white/80 bg-white text-[#29483c] shadow-sm transition hover:-translate-x-0.5 hover:bg-[#f8faf5] sm:left-8 sm:top-8"
            aria-label="Back to products"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="size-full min-h-[260px] object-contain mix-blend-multiply lg:min-h-[360px]"
            />
          ) : (
            <div className="flex min-h-[260px] items-center justify-center text-[#a6ada2] lg:min-h-[360px]">
              <Package size={64} strokeWidth={1.2} aria-hidden="true" />
            </div>
          )}

          {category && (
            <span className="absolute bottom-5 left-5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#52644f] shadow-sm sm:bottom-8 sm:left-8">
              {category}
            </span>
          )}
        </section>

        <section className="flex flex-col justify-center px-6 py-7 sm:px-8 lg:px-9 lg:py-9">
          {product?.brand && (
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#789a37]">
              {product.brand}
            </p>
          )}

          <h1 className="text-2xl font-bold leading-tight tracking-[-0.04em] text-[#173c31] sm:text-3xl">
            {title}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            {Number(product?.ratings) > 0 ? (
              <>
                <span className="flex items-center gap-1 text-sm font-semibold text-[#29483c]">
                  <Star size={16} fill="#d9f36a" className="text-[#789a37]" aria-hidden="true" />
                  {Number(product.ratings).toFixed(1)}
                </span>
                <span className="text-sm text-[#8a988f]">
                  ({Number(product?.numReviews || 0)} reviews)
                </span>
              </>
            ) : (
              <span className="text-sm text-[#8a988f]">No reviews yet</span>
            )}
          </div>

          <div className="mt-7 flex items-end gap-3 border-b border-[#edf0e8] pb-7">
            <p className="text-3xl font-bold tracking-tight text-[#173c31]">
              ${(hasDiscount ? discountPrice : price).toFixed(2)}
            </p>
            {hasDiscount && (
              <>
                <p className="mb-1 text-lg text-[#98a298] line-through">${price.toFixed(2)}</p>
                <span className="mb-1 rounded-full bg-[#fff0ec] px-2.5 py-1 text-xs font-bold text-[#a44435]">
                  Save {Math.round(((price - discountPrice) / price) * 100)}%
                </span>
              </>
            )}
          </div>

          <div className="mt-7">
            <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-[#29483c]">
              Description
            </h2>
            <p className="mt-3 whitespace-pre-line text-[15px] leading-7 text-[#667269]">
              {product?.description || 'No description available.'}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#edf0e8] bg-[#fafbf8] px-4 py-4">
              <p className="text-xs font-semibold text-[#8a988f]">Availability</p>
              <p className={`mt-1 text-sm font-bold ${inStock ? 'text-[#4d742c]' : 'text-[#a44435]'}`}>
                {inStock ? 'In stock' : 'Out of stock'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#edf0e8] bg-[#fafbf8] px-4 py-4">
              <p className="text-xs font-semibold text-[#8a988f]">Quantity</p>
              <p className="mt-1 text-sm font-bold text-[#29483c]">
                {Number.isFinite(stock) ? `${stock} available` : 'Not specified'}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={!inStock}
            className="mt-8 h-13 w-full rounded-xl bg-[#173c31] px-6 text-sm font-bold text-white shadow-sm transition hover:bg-[#245744] disabled:cursor-not-allowed disabled:bg-[#c9d0c5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c]"
          >
            {inStock ? 'Add to cart' : 'Unavailable'}
          </button>

          {product?.sku && (
            <p className="mt-4 text-center text-xs font-medium uppercase tracking-wider text-[#98a298]">
              SKU: {product.sku}
            </p>
          )}
        </section>
      </div>
    </article>
  )
}

export default ProductDetailCard