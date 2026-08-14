import { Link, useParams } from 'react-router-dom'

function ProductDetails() {
  const { id } = useParams()

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090d22] text-white">

      {/* Background glows */}
      <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[140px]" />
      <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-amber-400/15 blur-[140px]" />

      <section className="relative z-10 mx-auto max-w-7xl px-7 py-14 md:px-12">

        {/* Breadcrumb */}
        <div className="mb-10 flex items-center gap-3 text-xs text-white/40">
          <Link to="/" className="transition hover:text-amber-200">
            Home
          </Link>

          <span>/</span>

          <Link to="/shop" className="transition hover:text-amber-200">
            Shop
          </Link>

          <span>/</span>

          <span className="text-amber-200">
            Product {id}
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* PRODUCT IMAGE AREA */}
          <div className="relative flex min-h-[550px] items-center justify-center overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.04]">

            <div className="absolute h-[380px] w-[380px] rounded-full border border-amber-200/15" />

            <div className="absolute h-[280px] w-[280px] rounded-full border border-violet-200/15" />

            <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-amber-200/30 bg-amber-200/10 text-6xl text-amber-200">
              ✦
            </div>

            <span className="absolute bottom-8 left-8 text-xs uppercase tracking-[0.3em] text-white/30">
              Product Preview
            </span>

          </div>


          {/* PRODUCT INFO */}
          <div className="flex flex-col justify-center">

            <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
              Genies Selection
            </p>

            <h1 className="mt-5 font-serif text-5xl leading-tight md:text-6xl">
              Luxury Product
            </h1>

            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-white/35">
              Product ID: {id}
            </p>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/55">
              A carefully selected luxury piece crafted for character,
              refinement and timeless appeal. Product information, brand,
              pricing and images will later come from our product data source.
            </p>

            {/* PRICE */}
            <div className="mt-9 border-y border-white/10 py-7">

              <p className="text-xs uppercase tracking-[0.25em] text-white/35">
                Price
              </p>

              <p className="mt-2 font-serif text-4xl text-amber-200">
                ₹ --,---
              </p>

            </div>


            {/* ACTIONS */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">

              <button
                type="button"
                className="flex-1 rounded-2xl bg-gradient-to-r from-[#e9c46a] to-[#d89b49] px-7 py-4 font-semibold text-[#17120a] transition duration-300 hover:scale-[1.02]"
              >
                Add to Bag
              </button>

              <button
                type="button"
                className="rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                ♡ Wishlist
              </button>

            </div>


            {/* FEATURES */}
            <div className="mt-10 grid grid-cols-3 gap-4">

              <div>
                <p className="text-xs text-white/30">
                  Authentic
                </p>
                <p className="mt-1 text-sm">
                  Verified
                </p>
              </div>

              <div>
                <p className="text-xs text-white/30">
                  Delivery
                </p>
                <p className="mt-1 text-sm">
                  Premium
                </p>
              </div>

              <div>
                <p className="text-xs text-white/30">
                  Collection
                </p>
                <p className="mt-1 text-sm">
                  Curated
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}

export default ProductDetails