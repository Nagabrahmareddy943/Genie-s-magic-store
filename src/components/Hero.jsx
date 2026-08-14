function Hero() {
  return (
    <section className="min-h-[85vh] flex items-center justify-center bg-black text-white px-8">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-gray-400 mb-4">
          Enter the extraordinary
        </p>

        <h1 className="text-6xl md:text-8xl font-bold">
          Genies Magic Store
        </h1>

        <p className="mt-6 text-gray-400 max-w-xl mx-auto">
          Discover luxury watches, premium accessories, and rare pieces made to stand out.
        </p>

        <button className="mt-8 border border-white px-8 py-3 hover:bg-white hover:text-black transition">
          Explore Collection
        </button>
      </div>
    </section>
  )
}

export default Hero