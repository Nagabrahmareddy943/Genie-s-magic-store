import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-90px)] overflow-hidden bg-[#090d22] text-white">

      {/* Background glow */}
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-violet-600/30 blur-[120px]" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-amber-400/20 blur-[120px]" />

      {/* Decorative stars */}
      <span className="absolute left-[12%] top-[20%] text-3xl text-amber-200/60">
        ✦
      </span>

      <span className="absolute right-[15%] top-[25%] text-2xl text-violet-200/60">
        ✧
      </span>

      <span className="absolute bottom-[20%] right-[30%] text-xl text-amber-200/40">
        ✦
      </span>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl items-center px-7 md:px-12">

        <div className="max-w-4xl">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-white/5 px-4 py-2 backdrop-blur-lg">
            <span className="text-amber-200">✦</span>

            <span className="text-[10px] uppercase tracking-[0.35em] text-amber-100">
              The Luxury Realm
            </span>
          </div>

          <h1 className="font-serif text-6xl leading-[0.95] md:text-8xl lg:text-9xl">
            Your wish.
            <br />

            <span className="bg-gradient-to-r from-amber-200 via-[#f0c879] to-orange-300 bg-clip-text italic text-transparent">
              Your luxury.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/60 md:text-lg">
            Step into Genies Magic Store — a curated world of extraordinary
            watches and premium accessories designed for those who choose
            beyond the ordinary.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">

            <Link
              to="/shop"
              className="group flex items-center gap-4 rounded-full bg-gradient-to-r from-[#e9c46a] to-[#d89b49] px-8 py-4 text-sm font-semibold text-[#17120a] shadow-[0_10px_40px_rgba(216,155,73,0.25)] transition duration-300 hover:scale-105"
            >
              Explore Collection

              <span className="transition duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              to="/login"
              className="rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm text-white/80 backdrop-blur-lg transition duration-300 hover:bg-white/10 hover:text-white"
            >
              Private Access
            </Link>

          </div>

          {/* Categories */}
          <div className="mt-14 flex flex-wrap gap-3">

            {[
              'Luxury Watches',
              'Leather Goods',
              'Eyewear',
              'Premium Accessories',
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/40"
              >
                {item}
              </span>
            ))}

          </div>

        </div>

        {/* Decorative magic portal */}
        <div className="pointer-events-none absolute right-[-180px] top-1/2 hidden h-[650px] w-[650px] -translate-y-1/2 lg:block">

          <div className="absolute inset-0 rounded-full border border-violet-300/10" />

          <div className="absolute inset-[70px] rounded-full border border-amber-200/15" />

          <div className="absolute inset-[150px] rounded-full border border-violet-200/20" />

          <div className="absolute inset-[230px] flex items-center justify-center rounded-full border border-amber-200/30 bg-amber-300/5 text-7xl text-amber-200/50 shadow-[0_0_100px_rgba(251,191,36,0.15)]">
            ✦
          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero