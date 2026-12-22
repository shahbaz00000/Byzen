import { useRef, useState } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { AuthHooks } from '../../hooks/authHooks.js'
import { useNavigate } from 'react-router-dom'
import ErrorMessage from '../../components/error/Error.jsx'

const AddAddress = () => {

    const {accessToken} = AuthHooks();
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    const nameRef = useRef();
    const mobileRef = useRef();
    const streetRef = useRef();
    const cityRef = useRef();
    const stateRef = useRef();
    const pincodeRef = useRef();
    const typeRef = useRef();

    const handleAddAddressFormSubmit = async(e) => {
        e.preventDefault();
        const name = nameRef.current.value;
        const mobile = mobileRef.current.value;
        const street = streetRef.current.value;
        const city = cityRef.current.value;
        const state = stateRef.current.value;
        const pincode = pincodeRef.current.value;
        const addressType = typeRef.current.value;
        try{
        const res = await fetch('http://localhost:3000/api/v1/customer/address', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
            },
            body: JSON.stringify({ name, mobile, street, city, state, pincode, addressType })
        });

        if (!res.ok) {
            const data = await res.json();
            throw new Error(data.errorMessage || data.message || 'Failed to add address');
        }
        // Navigate to the addresses page after successful submission
        navigate('/customer/addresses');
    } catch (error) {
        setError(error.message);
        console.error('Error adding address:', error);
    }
};

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#f5f7f1] px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_rgba(27,54,43,0.12)]">
        <header className="relative overflow-hidden bg-[#173c31] px-6 py-8 text-white sm:px-9">
          <div className="pointer-events-none absolute -right-14 -top-16 size-44 rounded-full border-[28px] border-white/5" />
          <div className="relative flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#d9f36a] text-[#173c31]">
              <MapPin size={23} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#cfe0c5]">
                Delivery details
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-[-0.04em]">
                Add a new address
              </h1>
            </div>
          </div>
        </header>

        {error && (
          <div className="px-6 pt-6 sm:px-9">
            <ErrorMessage errorMessage={error} />
          </div>
        )}

        <form onSubmit={handleAddAddressFormSubmit} className="px-6 py-8 sm:px-9 sm:py-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-[#29483c]" htmlFor="address-name">
              Full name
              <input
                id="address-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                ref={nameRef}
                className="mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#9aa69c] focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-[#29483c]" htmlFor="address-mobile">
              Mobile number
              <input
                id="address-mobile"
                type="tel"
                name="mobile"
                placeholder="Enter mobile number"
                autoComplete="tel"
                inputMode="tel"
                ref={mobileRef}
                className="mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#9aa69c] focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-[#29483c] sm:col-span-2" htmlFor="address-street">
              Street address
              <input
                id="address-street"
                type="text"
                name="street"
                placeholder="House, building and street"
                autoComplete="street-address"
                ref={streetRef}
                className="mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#9aa69c] focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-[#29483c]" htmlFor="address-city">
              City
              <input
                id="address-city"
                type="text"
                name="city"
                placeholder="Enter city"
                autoComplete="address-level2"
                ref={cityRef}
                className="mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#9aa69c] focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-[#29483c]" htmlFor="address-state">
              State
              <input
                id="address-state"
                type="text"
                name="state"
                placeholder="Enter state"
                autoComplete="address-level1"
                ref={stateRef}
                className="mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#9aa69c] focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-[#29483c]" htmlFor="address-pincode">
              Pincode
              <input
                id="address-pincode"
                type="text"
                name="pincode"
                placeholder="Enter pincode"
                autoComplete="postal-code"
                inputMode="numeric"
                ref={pincodeRef}
                className="mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#9aa69c] focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25"
                required
              />
            </label>

            <label className="block text-sm font-semibold text-[#29483c]" htmlFor="address-type">
              Address type
              <select
                id="address-type"
                name="addressType"
                ref={typeRef}
                className="mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25"
                defaultValue="Home"
              >
                <option value="Home">Home</option>
                <option value="Work">Work</option>
                <option value="Other">Other</option>
              </select>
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
              Add address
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

export default AddAddress