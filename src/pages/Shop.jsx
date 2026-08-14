import { Link } from 'react-router-dom'

function Shop() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090d22] text-white">

      {/* BACKGROUND GLOWS */}
      <div className="absolute left-[-120px] top-[-100px] h-[430px] w-[430px] rounded-full bg-violet-600/25 blur-[130px]" />

      <div className="absolute bottom-[-150px] right-[-100px] h-[450px] w-[450px] rounded-full bg-amber-400/20 blur-[130px]" />

      {/* HEADER */}
      <header className="relative z-20 flex items-center justify-between px-8 py-7 md:px-12">

        <Link to="/">
          <p className="font-serif text-2xl">
            Genies
          </p>

          <p className="text-[9px] uppercase tracking-[0.35em] text-amber-200">
            Magic Store
          </p>
        </Link>

        <Link
          to="/login"
          className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs backdrop-blur-lg transition hover:bg-white/10"
        >
          My Account
        </Link>

      </header>

      {/* MAIN */}
      <section className="relative z-10 flex min-h-[calc(100vh-100px)] items-center px-7 pb-12 md:px-12">

        <div className="mx-auto w-full max-w-7xl">

          <div className="mb-10">

            <p className="text-xs uppercase tracking-[0.4em] text-amber-200">
              Choose Your Desire
            </p>

            <h1 className="mt-4 font-serif text-5xl md:text-7xl">
              The Luxury
              <span className="ml-3 bg-gradient-to-r from-amber-200 to-orange-300 bg-clip-text text-transparent">
                Collection
              </span>
            </h1>

          </div>


          {/* COLLECTION PORTALS */}
          <div className="grid gap-6 lg:grid-cols-2">

            {/* WATCHES */}
            <Link
              to="/watches"
              className="group relative min-h-[420px] overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-violet-900/50 to-[#0d1029] p-9 shadow-2xl"
            >

              <div className="absolute right-[-60px] top-[-50px] h-72 w-72 rounded-full border border-violet-300/20 transition duration-700 group-hover:scale-110" />

              <div className="absolute right-4 top-14 h-48 w-48 rounded-full border border-amber-200/20 transition duration-700 group-hover:rotate-45" />

              <div className="relative flex h-full flex-col justify-between">

                <span className="w-fit rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/60">
                  01
                </span>

                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.35em] text-violet-200">
                    Fine Timepieces
                  </p>

                  <h2 className="font-serif text-5xl">
                    Luxury
                    <br />
                    Watches
                  </h2>

                  <div className="mt-7 flex items-center gap-3 text-sm text-amber-200">
                    Explore Watches
                    <span className="transition duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>
                </div>

              </div>

            </Link>


            {/* ACCESSORIES */}
            <Link
              to="/accessories"
              className="group relative min-h-[420px] overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-[#342215] to-[#101327] p-9 shadow-2xl"
            >

              <div className="absolute -right-10 -top-16 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />

              <div className="absolute right-14 top-16 text-7xl text-amber-200/20 transition duration-700 group-hover:rotate-45 group-hover:scale-125">
                ✦
              </div>

              <div className="relative flex h-full flex-col justify-between">

                <span className="w-fit rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/60">
                  02
                </span>

                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.35em] text-amber-200">
                    Crafted Details
                  </p>

                  <h2 className="font-serif text-5xl">
                    Luxury
                    <br />
                    Accessories
                  </h2>

                  <div className="mt-7 flex items-center gap-3 text-sm text-amber-200">
                    Explore Accessories
                    <span className="transition duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>
                </div>

              </div>

            </Link>

          </div>

        </div>

      </section>

    </main>
  )
}

export default Shop
