import { Link } from 'react-router-dom'

function Login() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090d22] text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#5038a8_0%,transparent_35%),radial-gradient(circle_at_bottom_right,#b8863b_0%,transparent_30%)]" />

      {/* GLOWING ORBS */}
      <div className="absolute left-[8%] top-[18%] h-52 w-52 rounded-full bg-violet-500/30 blur-[80px]" />
      <div className="absolute bottom-[8%] right-[12%] h-64 w-64 rounded-full bg-amber-300/20 blur-[90px]" />

      {/* DECORATIVE STARS */}
      <div className="absolute left-[12%] top-[15%] text-3xl text-amber-200/70">
        ✦
      </div>

      <div className="absolute right-[16%] top-[22%] text-xl text-violet-200/80">
        ✧
      </div>

      <div className="absolute bottom-[20%] left-[20%] text-2xl text-amber-100/50">
        ✦
      </div>

      {/* NAVBAR */}
      <header className="relative z-20 flex items-center justify-between px-7 py-7 md:px-12">

        <Link to="/" className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/50 bg-white/10 text-xl shadow-[0_0_25px_rgba(251,191,36,0.2)] backdrop-blur-xl">
            ✦
          </div>

          <div>
            <h1 className="font-serif text-xl tracking-wide">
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


      {/* LOGIN AREA */}
      <section className="relative z-10 flex min-h-[calc(100vh-100px)] items-center justify-center px-6 pb-16">

        <div className="relative w-full max-w-[1050px]">

          {/* OUTER GLOW */}
          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-r from-violet-500/20 via-transparent to-amber-300/20 blur-3xl" />

          <div className="relative grid overflow-hidden rounded-[36px] border border-white/15 bg-white/[0.08] shadow-2xl backdrop-blur-2xl lg:grid-cols-2">


            {/* LEFT MAGIC SECTION */}
            <section className="relative flex min-h-[520px] flex-col justify-between overflow-hidden p-9 md:p-12">

              <div className="absolute -right-28 top-12 h-80 w-80 rounded-full border border-white/10" />

              <div className="absolute -right-14 top-28 h-56 w-56 rounded-full border border-amber-200/20" />

              <div className="absolute right-10 top-40 flex h-32 w-32 items-center justify-center rounded-full border border-amber-300/30 bg-amber-200/10 text-5xl shadow-[0_0_70px_rgba(251,191,36,0.18)]">
                ✦
              </div>

              <div className="relative z-10">

                <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-amber-200/10 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-amber-100">
                  <span>✦</span>
                  Private Collection
                </div>

                <h2 className="mt-10 max-w-md font-serif text-5xl leading-[1.05] md:text-6xl">
                  Your wishes,
                  <br />

                  <span className="bg-gradient-to-r from-amber-200 to-orange-300 bg-clip-text text-transparent">
                    beautifully chosen.
                  </span>
                </h2>

                <p className="mt-6 max-w-sm leading-7 text-white/55">
                  Enter a world of extraordinary watches and luxury
                  accessories selected for those who want something beyond
                  ordinary.
                </p>

              </div>


              <div className="relative z-10 flex flex-wrap gap-3">

                {['Watches', 'Leather', 'Eyewear', 'Accessories'].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/50"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </section>


            {/* LOGIN FORM */}
            <section className="flex items-center bg-white/[0.06] p-9 md:p-12">

              <div className="w-full">

                <div className="mb-9">

                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200">
                    Welcome Back
                  </p>

                  <h2 className="mt-3 font-serif text-4xl md:text-5xl">
                    Enter the magic.
                  </h2>

                  <p className="mt-3 text-sm text-white/45">
                    Your private collection is waiting.
                  </p>

                </div>


                <form className="space-y-5">

                  {/* EMAIL */}
                  <div>
                    <label className="mb-2 block text-xs text-white/60">
                      Email Address
                    </label>

                    <div className="flex items-center rounded-2xl border border-white/15 bg-white/10 px-4 transition focus-within:border-amber-200/60 focus-within:bg-white/15">

                      <span className="mr-3 text-white/35">
                        ✉
                      </span>

                      <input
                        type="email"
                        placeholder="name@example.com"
                        className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-white/25"
                      />

                    </div>
                  </div>


                  {/* PASSWORD */}
                  <div>

                    <div className="mb-2 flex items-center justify-between">

                      <label className="text-xs text-white/60">
                        Password
                      </label>

                      <button
                        type="button"
                        className="text-xs text-amber-200 transition hover:text-amber-100"
                      >
                        Forgot?
                      </button>

                    </div>

                    <div className="flex items-center rounded-2xl border border-white/15 bg-white/10 px-4 transition focus-within:border-amber-200/60 focus-within:bg-white/15">

                      <span className="mr-3 text-white/35">
                        ◇
                      </span>

                      <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-white/25"
                      />

                    </div>

                  </div>


                  {/* LOGIN BUTTON */}
                  <button
                    type="submit"
                    className="group mt-3 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#e9c46a] to-[#d89b49] px-6 py-4 font-semibold text-[#17120a] shadow-[0_10px_40px_rgba(216,155,73,0.25)] transition duration-300 hover:scale-[1.02]"
                  >
                    Enter Genies

                    <span className="transition group-hover:translate-x-1">
                      ✦
                    </span>
                  </button>

                </form>


                <div className="my-7 flex items-center gap-4">

                  <div className="h-px flex-1 bg-white/10" />

                  <span className="text-[10px] uppercase tracking-[0.25em] text-white/30">
                    New Visitor
                  </span>

                  <div className="h-px flex-1 bg-white/10" />

                </div>


                <button
                  type="button"
                  className="w-full rounded-2xl border border-white/15 bg-white/[0.07] py-4 text-sm font-medium text-white/75 transition hover:bg-white/15 hover:text-white"
                >
                  Create your account
                </button>


                <p className="mt-7 text-center text-[11px] text-white/30">
                  Secure shopping · Exclusive collections · Premium experience
                </p>

              </div>

            </section>

          </div>

        </div>

      </section>

    </main>
  )
}

export default Login
