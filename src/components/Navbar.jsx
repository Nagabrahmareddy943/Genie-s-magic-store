import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="relative z-50 w-full border-b border-white/10 bg-[#090d22] px-7 py-5 text-white md:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-300/40 bg-white/5 text-amber-200">
            ✦
          </div>

          <div>
            <h1 className="font-serif text-xl">
              Genies
            </h1>

            <p className="text-[9px] uppercase tracking-[0.35em] text-amber-200">
              Magic Store
            </p>
          </div>
        </Link>

        {/* NAVIGATION */}
        <div className="hidden items-center gap-8 md:flex">

          <Link
            to="/"
            className="text-sm text-white/70 transition hover:text-amber-200"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="text-sm text-white/70 transition hover:text-amber-200"
          >
            Shop
          </Link>

          <Link
            to="/watches"
            className="text-sm text-white/70 transition hover:text-amber-200"
          >
            Watches
          </Link>

          <Link
            to="/accessories"
            className="text-sm text-white/70 transition hover:text-amber-200"
          >
            Accessories
          </Link>

        </div>

        {/* ACCOUNT */}
        <div className="flex items-center gap-4">

          <button
            type="button"
            className="text-xl text-white/70 transition hover:text-amber-200"
          >
            ♡
          </button>

          <Link
  to="/cart"
  className="text-sm text-white/70 transition hover:text-amber-200"
>
  Bag
</Link>

          <Link
            to="/login"
            className="rounded-full border border-amber-200/30 bg-white/5 px-5 py-2 text-xs text-amber-100 transition hover:bg-amber-200 hover:text-[#17120a]"
          >
            Sign In
          </Link>

        </div>

      </div>
    </nav>
  )
}

export default Navbar