function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-5 bg-black text-white">
      <h1 className="text-2xl font-bold">
        Genies Magic Store
      </h1>

      <div className="flex gap-6">
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">Collections</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  )
}

export default Navbar