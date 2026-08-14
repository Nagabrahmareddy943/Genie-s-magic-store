import { Link } from 'react-router-dom'

function Accessories() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090d22] text-white">

      {/* Background glows */}
      <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-fuchsia-600/20 blur-[140px]" />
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
            Accessories
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-white/5 px-4 py-2">
              <span className="text-amber-200">✦</span>

              <span className="text-[10px] uppercase tracking-[0.35em] text-amber-100">
                Refined Details
              </span>
            </div>

            <h1 className="font-serif text-6xl md:text-8xl">
              Luxury
              <span className="ml-4 bg-gradient-to-r from-amber-200 to-orange-300 bg-clip-text italic text-transparent">
                Accessories
              </span>
            </h1>

            <p className="mt-6 max-w-2xl leading-7 text-white/50">
              Explore premium accessories selected for craftsmanship,
              style and distinctive character.
            </p>
          </div>

          <div className="text-sm text-white/40">
            Curated Collection
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-8 flex flex-wrap gap-3">

          {[
            'All',
            'Leather',
            'Eyewear',
            'Wallets',
            'Belts',
            'Bags',
            'Jewellery',
          ].map((item) => (
            <button
              key={item}
              type="button"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs text-white/60 transition hover:border-amber-200/40 hover:text-amber-100"
            >
              {item}
            </button>
          ))}

        </div>

        {/* Products placeholder */}
        <div className="mt-14 rounded-[32px] border border-white/10 bg-white/[0.04] px-8 py-20 text-center backdrop-blur-xl">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-amber-200/30 bg-amber-200/10 text-2xl text-amber-200">
            ✦
          </div>

          <h2 className="mt-6 font-serif text-3xl">
            Premium pieces are arriving.
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/45">
            This area will soon be populated from our product data source
            with luxury belts, wallets, eyewear, bags and other premium
            accessories.
          </p>

        </div>

      </section>

    </main>
  )
}

export default Accessories