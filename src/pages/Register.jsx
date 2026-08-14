import { Link } from 'react-router-dom'

function Register() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090d22] text-white">

      {/* Background effects */}
      <div className="absolute left-[-100px] top-[-100px] h-[420px] w-[420px] rounded-full bg-violet-600/30 blur-[130px]" />

      <div className="absolute bottom-[-120px] right-[-100px] h-[430px] w-[430px] rounded-full bg-amber-400/20 blur-[130px]" />

      <span className="absolute left-[12%] top-[16%] text-3xl text-amber-200/60">
        ✦
      </span>

      <span className="absolute right-[15%] top-[20%] text-2xl text-violet-200/60">
        ✧
      </span>

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between px-7 py-7 md:px-12">

        <Link to="/" className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/50 bg-white/10 text-xl text-amber-200 backdrop-blur-xl">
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

        <Link
          to="/"
          className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs text-white/70 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
        >
          Back to Store
        </Link>

      </header>


      {/* Register section */}
      <section className="relative z-10 flex min-h-[calc(100vh-100px)] items-center justify-center px-6 pb-16">

        <div className="relative w-full max-w-[1100px]">

          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-r from-violet-500/20 via-transparent to-amber-300/20 blur-3xl" />

          <div className="relative grid overflow-hidden rounded-[36px] border border-white/15 bg-white/[0.08] shadow-2xl backdrop-blur-2xl lg:grid-cols-2">

            {/* Left section */}
            <section className="relative hidden min-h-[650px] overflow-hidden p-12 lg:flex lg:flex-col lg:justify-between">

              <div className="absolute right-[-80px] top-10 h-80 w-80 rounded-full border border-violet-300/20" />

              <div className="absolute right-10 top-32 h-52 w-52 rounded-full border border-amber-200/20" />

              <div className="absolute right-24 top-48 flex h-28 w-28 items-center justify-center rounded-full border border-amber-300/30 bg-amber-200/10 text-5xl text-amber-200">
                ✦
              </div>

              <div className="relative z-10">

                <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-amber-200/10 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-amber-100">
                  ✦ New Member
                </div>

                <h2 className="mt-10 max-w-md font-serif text-6xl leading-[1.05]">
  Let's find & collect
  <br />

  <span className="bg-gradient-to-r from-amber-200 to-orange-300 bg-clip-text text-transparent">
    rare luxury items.
  </span>
</h2>

                <p className="mt-6 max-w-sm leading-7 text-white/55">
                  Create your private account and discover exceptional watches,
                  accessories and exclusive collections.
                </p>

              </div>

              <div className="relative z-10">

                <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/30">
                  Membership Includes
                </p>

                <div className="space-y-3 text-sm text-white/55">
                  <p>✦ Personal wishlist</p>
                  <p>✦ Saved luxury collections</p>
                  <p>✦ Order history</p>
                  <p>✦ Exclusive releases</p>
                </div>

              </div>

            </section>


            {/* Form section */}
            <section className="flex items-center bg-white/[0.06] p-8 sm:p-10 md:p-12">

              <div className="w-full">

                <div className="mb-8">

                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200">
                    Create Account
                  </p>

                  <h2 className="mt-3 font-serif text-4xl md:text-5xl">
                    Join Genies.
                  </h2>

                  <p className="mt-3 text-sm text-white/45">
                    Your private luxury collection starts here.
                  </p>

                </div>


                <form className="space-y-5">

                  {/* Name */}
                  <div>

                    <label className="mb-2 block text-xs text-white/60">
                      Full Name
                    </label>

                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-amber-200/60 focus:bg-white/15"
                    />

                  </div>


                  {/* Email */}
                  <div>

                    <label className="mb-2 block text-xs text-white/60">
                      Email Address
                    </label>

                    <input
                      type="email"
                      placeholder="name@example.com"
                      className="w-full rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-amber-200/60 focus:bg-white/15"
                    />

                  </div>


                  {/* Password */}
                  <div>

                    <label className="mb-2 block text-xs text-white/60">
                      Password
                    </label>

                    <input
                      type="password"
                      placeholder="Create a password"
                      className="w-full rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-amber-200/60 focus:bg-white/15"
                    />

                  </div>


                  {/* Confirm Password */}
                  <div>

                    <label className="mb-2 block text-xs text-white/60">
                      Confirm Password
                    </label>

                    <input
                      type="password"
                      placeholder="Confirm your password"
                      className="w-full rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-amber-200/60 focus:bg-white/15"
                    />

                  </div>


                  {/* Create account */}
                  <button
                    type="submit"
                    className="mt-3 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#e9c46a] to-[#d89b49] px-6 py-4 font-semibold text-[#17120a] shadow-[0_10px_40px_rgba(216,155,73,0.25)] transition duration-300 hover:scale-[1.02]"
                  >
                    Create My Account
                    <span>✦</span>
                  </button>

                </form>


                <div className="my-7 flex items-center gap-4">

                  <div className="h-px flex-1 bg-white/10" />

                  <span className="text-[10px] uppercase tracking-[0.25em] text-white/30">
                    Already a Member
                  </span>

                  <div className="h-px flex-1 bg-white/10" />

                </div>


                <Link
                  to="/login"
                  className="block w-full rounded-2xl border border-white/15 bg-white/[0.07] py-4 text-center text-sm font-medium text-white/75 transition hover:bg-white/15 hover:text-white"
                >
                  Sign In
                </Link>

              </div>

            </section>

          </div>

        </div>

      </section>

    </main>
  )
}

export default Register