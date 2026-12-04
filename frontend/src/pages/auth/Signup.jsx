import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Sparkles } from 'lucide-react'
import {AuthHooks} from '../../hooks/authHooks.js'
import Error from '../../components/error/Error.jsx'
import Loading from '../../components/loading/Loading.jsx'

const Signup = () => {
  const usernameRef = useRef()
  const emailRef = useRef()
  const passwordRef = useRef()
  const avatarRef = useRef()
  const userTypeRef = useRef()

  const {handleSignup,error,isLoading} = AuthHooks();

  const handleSubmit = async(e) => {
    e.preventDefault()

    const username = usernameRef.current.value
    const email = emailRef.current.value
    const password = passwordRef.current.value
    const userType = userTypeRef.current.value

    const userData ={
      username,
      email,
      password,
      userType
    }
    await handleSignup(userData);

  }

  if (isLoading) {
    return <Loading />
  }

  const inputClass =
    'mt-2 block w-full rounded-xl border border-[#dfe5da] bg-white px-4 py-3 text-sm text-[#173c31] outline-none transition placeholder:text-[#9aa69c] focus:border-[#789a37] focus:ring-4 focus:ring-[#d9f36a]/25'
  const labelClass = 'block text-sm font-semibold text-[#29483c]'
 
  return (
    
    <main className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-[#f5f7f1] px-4 py-8 sm:px-6 sm:py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_rgba(27,54,43,0.12)] lg:grid-cols-[0.88fr_1.12fr]">
        <aside className="relative overflow-hidden bg-[#173c31] px-6 py-7 text-white sm:px-9 sm:py-9 lg:flex lg:min-h-[650px] lg:flex-col lg:justify-between lg:px-11 lg:py-12">
          <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border-[36px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-[#d9f36a]/10 blur-2xl" />

          <div className="relative flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[#d9f36a] text-[#173c31]">
              <ShoppingBag size={22} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="text-2xl font-extrabold tracking-[-0.06em]">
              byzen<span className="text-[#d9f36a]">.</span>
            </span>
          </div>

          <div className="relative mt-8 max-w-sm lg:mt-0">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-[#e5efdc]">
              <Sparkles size={14} className="text-[#d9f36a]" aria-hidden="true" />
              A better way to discover
            </span>
            <h1 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
              Find the things that feel like you.
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#d0ddd4]">
              Create your Byzen account to make shopping feel more personal.
            </p>
          </div>

          <p className="relative mt-8 hidden text-xs text-[#b8cbbd] lg:block">
            Thoughtful finds, all in one place.
          </p>
        </aside>

        <section className="px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
          <div className="mx-auto max-w-lg">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#789a37]">
              Get started
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-[#173c31] sm:text-[2.1rem]">
              Create your account
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#718078]">
              Join Byzen and start finding your next favorite thing.
            </p>

            {error && <Error error={error} />}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  Username
                  <input
                    type="text"
                    name="username"
                    placeholder="Your name"
                    autoComplete="username"
                    ref={usernameRef}
                    className={inputClass}
                    required
                  />
                </label>

                <label className={labelClass}>
                  Email address
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    ref={emailRef}
                    className={inputClass}
                    required
                  />
                </label>
              </div>

              <label className={labelClass}>
                Password
                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  ref={passwordRef}
                  className={inputClass}
                  required
                />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>
                  Account type
                  <select
                    name="userType"
                    ref={userTypeRef}
                    className={inputClass}
                    defaultValue="customer"
                    required
                  >
                    <option value="customer">Customer</option>
                    <option value="admin" disabled>
                      Admin (invite only)
                    </option>
                    <option value="seller">Seller</option>
                  </select>
                </label>
              </div>

              <button
                type="submit"
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#173c31] px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#245744] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96b52c]"
              >
                Create account
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#718078]">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-[#345f45] hover:text-[#173c31] hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Signup
