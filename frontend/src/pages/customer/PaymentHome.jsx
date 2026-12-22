import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Banknote, Check, CreditCard, LockKeyhole, ShieldCheck } from 'lucide-react'
import { useSelector } from 'react-redux'
import { AuthHooks } from '../../hooks/authHooks.js'

const PaymentHome = () => {
  const {addressId} = useParams();
  const shippingAddressId = addressId
  console.log(shippingAddressId)
  const { accessToken } = AuthHooks()
  const { cart, subTotal, total } = useSelector((state) => state.cart)
  const [paymentMethod, setPaymentMethod] = useState('');
  console.log(paymentMethod)
  const [address, setAddress] = useState(null);
  
  

  const safeSubTotal = Number(subTotal) || 0
  const safeTotal = Number(total) || 0
  const itemCount = cart?.items?.reduce((count, item) => count + (Number(item.quantity) || 0), 0) || 0

  const handlePlaceOrder = async (paymentMethod) => {
    try {
      const cartId = cart?._id; // Get the cart ID from the cart state
      console.log(cartId)
      const response = await fetch(`http://localhost:3000/api/v1/customer/create-order/${cartId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({shippingAddressId, paymentMethod }),
      });

      if (!response.ok) {
        throw new Error('Failed to place order');
      }
      const data = await response.json();
      console.log('Order placed successfully:', data);
    } catch (error) {
      console.error('Error placing order:', error);
    }
  };

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#f5f7f1] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/addresses"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#526b48] transition hover:text-[#173c31]"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to addresses
        </Link>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#789a37]">Checkout</p>
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-[#173c31]">Payment method</h1>
          <p className="mt-2 text-sm text-[#718078]">Choose how you would like to pay for your order.</p>
        </div>

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="space-y-4" aria-label="Payment options">
            <button
              type="button"
              onClick={() => setPaymentMethod('CashOnDelivery')}
              className={`group flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition ${
                paymentMethod === 'CashOnDelivery'
                  ? 'border-[#789a37] bg-[#f8faf3] shadow-[0_10px_30px_rgba(120,154,55,0.12)]'
                  : 'border-[#e3e8df] bg-white hover:border-[#b9c6ae]'
              }`}
            >
              <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${
                paymentMethod === 'CashOnDelivery' ? 'bg-[#d9f36a] text-[#173c31]' : 'bg-[#eef3e8] text-[#526b48]'
              }`}>
                <Banknote size={23} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold text-[#173c31]">Cash on Delivery</span>
                <span className="mt-1 block text-sm leading-5 text-[#718078]">
                  Pay with cash when your order is delivered.
                </span>
              </span>
              <span className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${
                paymentMethod === 'CashOnDelivery'
                  ? 'border-[#789a37] bg-[#789a37] text-white'
                  : 'border-[#cbd5c5] bg-white'
              }`}>
                {paymentMethod === 'CashOnDelivery' && <Check size={15} strokeWidth={3} aria-hidden="true" />}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('razorpay')}
              className={`group flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition ${
                paymentMethod === 'razorpay'
                  ? 'border-[#789a37] bg-[#f8faf3] shadow-[0_10px_30px_rgba(120,154,55,0.12)]'
                  : 'border-[#e3e8df] bg-white hover:border-[#b9c6ae]'
              }`}
            >
              <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${
                paymentMethod === 'razorpay' ? 'bg-[#d9f36a] text-[#173c31]' : 'bg-[#eef3e8] text-[#526b48]'
              }`}>
                <CreditCard size={23} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold text-[#173c31]">Razorpay</span>
                <span className="mt-1 block text-sm leading-5 text-[#718078]">
                  Pay securely with UPI, card or net banking.
                </span>
              </span>
              <span className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${
                paymentMethod === 'razorpay'
                  ? 'border-[#789a37] bg-[#789a37] text-white'
                  : 'border-[#cbd5c5] bg-white'
              }`}>
                {paymentMethod === 'razorpay' && <Check size={15} strokeWidth={3} aria-hidden="true" />}
              </span>
            </button>

            {address && (
              <div className="rounded-2xl border border-[#e3e8df] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#789a37]">Delivering to</p>
                <p className="mt-2 font-bold text-[#173c31]">{address.name}</p>
                <address className="mt-1 not-italic text-sm leading-6 text-[#59645b]">
                  {address.street}<br />
                  {[address.city, address.state, address.pincode].filter(Boolean).join(', ')}
                </address>
              </div>
            )}
          </section>

          <aside className="rounded-2xl border border-[#e3e8df] bg-white p-5 shadow-[0_12px_35px_rgba(27,54,43,0.08)] lg:sticky lg:top-6">
            <h2 className="text-base font-bold text-[#173c31]">Order summary</h2>
            <p className="mt-1 text-xs text-[#718078]">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
            </p>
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

            <button
              type="button"
              onClick={() => {handlePlaceOrder(paymentMethod)}}
              disabled={!paymentMethod}
              className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#173c31] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#245744] disabled:cursor-not-allowed disabled:bg-[#cbd3c7] disabled:text-[#718078]"
            >
              <LockKeyhole size={17} aria-hidden="true" />
              Place order
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#718078]">
              <ShieldCheck size={14} aria-hidden="true" />
              Secure checkout
            </p>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default PaymentHome