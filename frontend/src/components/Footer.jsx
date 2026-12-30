
function Footer() {
  return (
    <footer className="bg-[#153c2b] text-white px-6 md:px-16 py-10">

      <div className="flex flex-col md:flex-row justify-between gap-6">

        <div>
          <h2 className="text-2xl font-bold">
            🌱 WasteWise
          </h2>

          <p className="text-green-200 text-sm mt-3">
            Smart choices. Less waste. Better tomorrow.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-green-100">
          <a href="#features" className="hover:text-white">
            Features
          </a>

          <a href="#how" className="hover:text-white">
            How It Works
          </a>

          <a href="#about" className="hover:text-white">
            About
          </a>
        </div>

      </div>

      <div className="border-t border-green-700 mt-8 pt-6 text-center">
        <p className="text-green-200 text-sm">
          © 2026 WasteWise. All rights reserved.
        </p>
      </div>

    </footer>
  )
}

export default Footer
