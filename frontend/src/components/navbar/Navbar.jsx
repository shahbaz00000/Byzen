import { useEffect, useState } from 'react'
import { Search, ShoppingBag, ShoppingCart, UserRound, LogOut } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthHooks } from '../../hooks/authHooks'
import { useDispatch } from 'react-redux'
import { logoutThunk } from '../../pages/auth/authSlicer.js'



const Navbar = () => {
  const {isLoggedIn,userType} = AuthHooks();
  const dispatch = useDispatch();
 

  const handleLogout = async () => {
    await dispatch(logoutThunk());
  };

  // Search functionality
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const handleSearch = (event) => {
    event.preventDefault()
    const trimmedSearchTerm = searchTerm.trim()
    if (trimmedSearchTerm) {
      const searchParams = new URLSearchParams()
      searchParams.set('search', trimmedSearchTerm)
      navigate(`/products?${searchParams.toString()}`)
    } else {
      navigate("/")
    }
  }


  const linkClass =
    'shrink-0 rounded-full px-3 py-2 text-xs font-medium text-[#52645a] transition-colors hover:bg-[#f1f4eb] hover:text-[#173c31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c] md:px-4 md:text-sm'

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8ebe4] bg-[#fffefa]/95 shadow-[0_4px_20px_rgba(27,54,43,0.04)] backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center px-4 sm:px-8 lg:px-10">
        <Link
          to="/"
          aria-label="Byzen home"
          className="group inline-flex shrink-0 items-center gap-2"
        >
          <span className="flex size-10 items-center justify-center rounded-2xl bg-[#d9f36a] text-[#173c31] transition-transform duration-200 group-hover:-rotate-6 md:size-11">
            <ShoppingBag size={22} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="text-[23px] font-extrabold leading-none tracking-[-0.06em] text-[#173c31] md:text-[25px]">
            byzen<span className="text-[#96b52c]">.</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="ml-3 flex min-w-0 flex-1 items-center gap-0 overflow-x-auto whitespace-nowrap md:ml-8 md:flex-none md:gap-1"
        > 
         {isLoggedIn && userType === "seller" && (
          <>
            <Link to="/create-product" className={linkClass}>
              Create product
            </Link>
            <Link to="/create-category" className={linkClass}>
              Add Category
            </Link>
            </>
          )}
          {isLoggedIn && userType === "customer" && (
            <Link to="/my-orders" className={linkClass}>
              My orders
            </Link>
          )}
        </nav>
        <div className="mx-2 min-w-0 flex-1 md:mx-5">
          <form
            onSubmit={handleSearch}
            role="search"
            className="mx-auto flex h-10 max-w-md items-center overflow-hidden rounded-full border border-[#dfe5da] bg-white transition focus-within:border-[#789a37] focus-within:ring-4 focus-within:ring-[#d9f36a]/25"
          >
            <label htmlFor="navbar-product-search" className="sr-only">
              Search products
            </label>
            <input
              id="navbar-product-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products..."
              className="min-w-0 flex-1 bg-transparent px-3 text-xs text-[#173c31] outline-none placeholder:text-[#8a988f] sm:px-4 sm:text-sm"
            />
            <button
              type="submit"
              aria-label="Search products"
              className="flex h-full shrink-0 items-center justify-center bg-[#173c31] px-3 text-white transition hover:bg-[#245744] sm:px-4"
            >
              <Search size={16} aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="ml-1 flex shrink-0 items-center gap-1 md:ml-auto md:gap-2">
          {isLoggedIn && userType === "customer" && (
            <Link
              to="/cart"
              aria-label="Cart"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-[#29483c] transition-colors hover:bg-[#f1f4eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c] md:h-11 md:w-auto md:gap-2 md:px-4"
            >
            <ShoppingCart size={17} strokeWidth={1.9} aria-hidden="true" />
            <span className="sr-only md:not-sr-only">Cart</span>
          </Link>
          )}
          {!isLoggedIn && (
            <>
            <Link
              to="/login"
              aria-label="Log in"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-[#29483c] transition-colors hover:bg-[#f1f4eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c] md:h-11 md:w-auto md:gap-2 md:px-4"
            >
            <UserRound size={16} strokeWidth={1.9} aria-hidden="true" />
            <span className="sr-only md:not-sr-only">Log in</span>
          </Link>
          <Link
            to="/signup"
            aria-label="Sign up"
            className="ml-1 inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#173c31] px-4 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#245744] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c] md:h-11 md:px-5 md:text-sm"
          >
            <span className="sr-only md:not-sr-only">Sign up</span>
          </Link>
          </>
          )}
          {isLoggedIn && (
            <button
              className="ml-1 inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#173c31] px-4 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#245744] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c] md:h-11 md:px-5 md:text-sm"
              onClick={()=>{
                handleLogout()
              }}
            >
              <LogOut size={16} strokeWidth={1.9} aria-hidden="true" />
              <span className="sr-only md:not-sr-only">Logout</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
