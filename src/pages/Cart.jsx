import { Link } from 'react-router-dom'

function Cart() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090d22] text-white">

      {/* Background glow */}
      <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[140px]" />
      <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-amber-400/15 blur-[140px]" />

      <section className="relative z-10 mx-auto max-w-7xl px-7 py-14 md:px-12">

        {/* Breadcrumb */}
        <div className="mb-10 flex items-center gap-3 text-xs text-white/40">
          <Link
            to="/"
            className="transition hover:text-amber-200"
          >
            Home
          </Link>

          <span>/</span>

          <span className="text-amber-200">
            Shopping Bag
          </span>
        </div>

        {/* Heading */}
        <div className="border-b border-white/10 pb-10">

          <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
            Your Collection
          </p>

          <h1 className="mt-4 font-serif text-6xl md:text-7xl">
            Shopping
            <span className="ml-3 bg-gradient-to-r from-amber-200 to-orange-300 bg-clip-text italic text-transparent">
              Bag
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-white/45">
            Your selected watches and luxury accessories will appear here.
          </p>

        </div>

        {/* Cart area */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_380px]">

          {/* Empty cart */}
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[32px] border border-white/10 bg-white/[0.04] px-8 text-center">

            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-amber-200/30 bg-amber-200/10 text-3xl text-amber-200">
              ✦
            </div>

            <h2 className="mt-7 font-serif text-3xl">
              Your bag is waiting.
            </h2>

            <p className="mt-4 max-w-md leading-7 text-white/45">
              Discover rare watches and luxury accessories and add your
              favourite pieces to your collection.
            </p>

            <Link
              to="/shop"
              className="mt-8 rounded-full bg-gradient-to-r from-[#e9c46a] to-[#d89b49] px-8 py-4 text-sm font-semibold text-[#17120a] transition hover:scale-105"
            >
              Explore Collection
            </Link>

          </div>

          {/* Order summary */}
          <aside className="h-fit rounded-[28px] border border-white/10 bg-white/[0.05] p-7">

            <p className="text-xs uppercase tracking-[0.3em] text-amber-200">
              Order Summary
            </p>

            <div className="mt-7 space-y-4">

              <div className="flex justify-between text-sm text-white/50">
                <span>Subtotal</span>
                <span>₹0</span>
              </div>

              <div className="flex justify-between text-sm text-white/50">
                <span>Delivery</span>
                <span>₹0</span>
              </div>

              <div className="border-t border-white/10 pt-5">

                <div className="flex items-center justify-between">

                  <span className="text-sm">
                    Total
                  </span>

                  <span className="font-serif text-3xl text-amber-200">
                    ₹0
                  </span>

                </div>

              </div>

            </div>

            <button
              type="button"
              disabled
              className="mt-8 w-full cursor-not-allowed rounded-2xl bg-white/10 px-6 py-4 text-sm text-white/30"
            >
              Proceed to Checkout
            </button>

            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-white/25">
              Secure checkout
            </p>

          </aside>

        </div>

      </section>

    </main>
  )
}

export default Cart