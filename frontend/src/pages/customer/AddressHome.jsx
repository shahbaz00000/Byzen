import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Home, MapPin, Plus, BriefcaseBusiness } from 'lucide-react'
import { AuthHooks } from '../../hooks/authHooks.js'
import Loading from '../../components/loading/Loading.jsx'
import ErrorMessage from '../../components/error/Error.jsx'
import { useSelector } from 'react-redux'

const AddressHome = () => {

    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const { accessToken } = AuthHooks();

    const { cart, subTotal, total } = useSelector((state) => state.cart);
    const safeSubTotal = Number(subTotal) || 0;
    const safeTotal = Number(total) || 0;
    const totalDiscount = safeSubTotal > safeTotal ? safeSubTotal - safeTotal : 0;
    const itemCount = cart?.items?.reduce((count, item) => count + (Number(item.quantity) || 0), 0) || 0;

    useEffect(() => {
        const fetchAddresses = async () => {
            setLoading(true);
            try {
                const response = await fetch('http://localhost:3000/api/v1/customer/address', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessToken}`
                    }
                });
                const data = await response.json();
                if(!response.ok) {
                    throw new Error(data.errorMessage || data.message || 'Failed to fetch addresses');
                }
                setAddresses(data.addresses);
                setError(null);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAddresses();
    }, [accessToken]);


    if (loading) {
        return <Loading />;
    }

    if (error) {
        return (
            <main className="min-h-[calc(100vh-76px)] bg-[#f5f7f1] px-4 py-10 sm:px-6 sm:py-16">
                <div className="mx-auto max-w-4xl">
                    <ErrorMessage errorMessage={error} />
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-[calc(100vh-76px)] bg-[#f5f7f1] px-4 py-10 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-5xl">
                <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#789a37]">
                            My account
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-[#173c31]">
                            Saved addresses
                        </h1>
                        <p className="mt-2 text-sm text-[#718078]">
                            Manage the locations used for your deliveries.
                        </p>
                    </div>
                    <Link
                        to="/customer/add-address"
                        className="group inline-flex h-12 items-center justify-center gap-2 self-start rounded-xl bg-[#173c31] px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#245744] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c] sm:self-auto"
                    >
                        <Plus size={18} strokeWidth={2.2} aria-hidden="true" />
                        Add address
                    </Link>
                </div>

                <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-7">
                    {!addresses || addresses.length === 0 ? (
                        <section className="flex min-h-72 flex-col items-center justify-center rounded-[2rem] border border-dashed border-[#cfd8ca] bg-white px-6 py-12 text-center shadow-[0_24px_70px_rgba(27,54,43,0.08)]">
                            <span className="flex size-14 items-center justify-center rounded-2xl bg-[#eef3e8] text-[#526b48]">
                                <MapPin size={26} strokeWidth={1.8} aria-hidden="true" />
                            </span>
                            <h2 className="mt-5 text-xl font-bold text-[#173c31]">No addresses yet</h2>
                            <p className="mt-2 max-w-sm text-sm leading-6 text-[#718078]">
                                Add a delivery address to make checkout faster and easier.
                            </p>
                            <Link
                                to="/customer/add-address"
                                className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#d9f36a] px-5 text-sm font-semibold text-[#173c31] transition hover:bg-[#caea54]"
                            >
                                <Plus size={17} aria-hidden="true" />
                                Add your first address
                            </Link>
                        </section>
                    ) : (
                        <section className="grid gap-5 sm:grid-cols-2">
                        {addresses.map((address) => {
                            const type = address.addressType || 'Home';
                            const TypeIcon = type === 'Work' ? BriefcaseBusiness : Home;

                            return (
                                <article
                                    key={address._id}
                                    className="relative overflow-hidden rounded-2xl border border-[#e3e8df] bg-white p-6 shadow-[0_12px_35px_rgba(27,54,43,0.08)]"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#eef3e8] text-[#526b48]">
                                                <TypeIcon size={20} strokeWidth={1.8} aria-hidden="true" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="truncate text-xs font-semibold uppercase tracking-[0.12em] text-[#789a37]">
                                                    {type}
                                                </p>
                                                <h2 className="mt-1 truncate text-lg font-bold text-[#173c31]">
                                                    {address.name}
                                                </h2>
                                            </div>
                                        </div>
                                    </div>

                                    <address className="mt-5 not-italic text-sm leading-6 text-[#59645b]">
                                        <p>{address.street}</p>
                                        <p>
                                            {[address.city, address.state, address.pincode].filter(Boolean).join(', ')}
                                        </p>
                                        <p className="mt-2 font-semibold text-[#29483c]">
                                            Mobile: {address.mobile}
                                        </p>
                                    </address>

                                    <button
                                        type="button"
                                        onClick={() => 
                                            navigate(`/payment/${address._id}`)}
                                        className="group mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#173c31] px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#245744] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c]"
                                    >
                                        Continue with this address
                                        <ArrowRight
                                            size={17}
                                            className="transition-transform group-hover:translate-x-1"
                                            aria-hidden="true"
                                        />
                                    </button>
                                </article>
                            );
                        })}
                    </section>
                )}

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
                            {totalDiscount > 0 && (
                                <div className="flex justify-between gap-4 text-[#526b48]">
                                    <span>Discount</span>
                                    <span className="font-medium">- Rs {totalDiscount.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-between gap-4 text-[#59645b]">
                                <span>Shipping</span>
                                <span className="text-right text-xs text-[#718078]">Calculated at checkout</span>
                            </div>
                        </div>
                        <div className="flex justify-between gap-4 pt-4 text-sm font-bold text-[#173c31]">
                            <span>Total</span>
                            <span>Rs {safeTotal.toFixed(2)}</span>
                        </div>
                        <Link
                            to="/cart"
                            className="mt-5 block h-11 rounded-xl border border-[#dfe5da] text-center text-sm font-semibold leading-[44px] text-[#29483c] transition hover:bg-[#f5f7f1]"
                        >
                            Back to cart
                        </Link>
                    </aside>
                </div>
            </div>
        </main>
    )

}

export default AddressHome