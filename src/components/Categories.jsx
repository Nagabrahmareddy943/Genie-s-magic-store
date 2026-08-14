const categories = [
  {
    title: 'Luxury Watches',
    subtitle: 'Precision. Heritage. Status.',
  },
  {
    title: 'Premium Accessories',
    subtitle: 'Details that define you.',
  },
  {
    title: 'Designer Essentials',
    subtitle: 'Crafted for modern luxury.',
  },
]

function LuxuryCategories() {
  return (
    <section className="bg-black text-white px-8 py-20">
      <div className="max-w-7xl mx-auto">
        <p className="text-sm uppercase tracking-[0.4em] text-gray-500 mb-3">
          Curated for you
        </p>

        <h2 className="text-4xl md:text-5xl font-semibold mb-12">
          Explore Luxury
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div
              key={category.title}
              className="group min-h-[320px] border border-white/10 bg-zinc-950 p-8 flex flex-col justify-end hover:border-white/30 transition duration-500"
            >
              <p className="text-gray-500 text-sm mb-2">
                {category.subtitle}
              </p>

              <h3 className="text-2xl font-medium group-hover:translate-x-2 transition duration-500">
                {category.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LuxuryCategories