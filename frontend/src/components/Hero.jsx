
function Hero() {
  return (
    <section className="px-6 md:px-16 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

      {/* Left Content */}
      <div>
        <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
          🌍 Smart Food Waste Management
        </span>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-7">
          Waste Less.
          <span className="text-green-700"> Save More.</span>
          <br />
          Grow Smarter.
        </h1>

        <p className="text-gray-600 text-lg mt-6 leading-relaxed max-w-lg">
          An intelligent platform helping cafes and small food
          businesses reduce food waste, manage inventory and
          make smarter business decisions.
        </p>

        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="#features"
            className="bg-green-700 text-white px-7 py-3 rounded-full font-medium hover:bg-green-800"
          >
            Explore WasteWise →
          </a>

          <a
            href="#about"
            className="border border-green-700 text-green-800 px-7 py-3 rounded-full font-medium hover:bg-green-50"
          >
            Learn More
          </a>
        </div>

        <div className="flex gap-8 mt-12">
          <div>
            <h3 className="text-2xl font-bold">Smart</h3>
            <p className="text-gray-500 text-sm">Inventory Tracking</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold">AI</h3>
            <p className="text-gray-500 text-sm">Demand Insights</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold">Eco</h3>
            <p className="text-gray-500 text-sm">Sustainable Future</p>
          </div>
        </div>
      </div>

      {/* Right Preview */}
      <div className="bg-[#e5f1e5] rounded-[35px] p-8 md:p-12">
        <div className="bg-white rounded-3xl p-7 shadow-lg">

          <div className="flex justify-between items-center mb-8">
            <h2 className="font-bold text-xl">Your Kitchen Overview</h2>
            <span className="text-green-700 text-sm">● Live Preview</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              ["🥬", "Inventory", "Manage food stock"],
              ["⏰", "Expiry Alerts", "Track fresh items"],
              ["🤖", "AI Insights", "Smarter predictions"],
              ["📊", "Analytics", "Understand waste"]
            ].map((item, index) => (
              <div key={index} className="bg-green-50 rounded-2xl p-5">
                <span className="text-3xl">{item[0]}</span>
                <h3 className="text-xl font-bold mt-3">{item[1]}</h3>
                <p className="text-gray-500 text-sm">{item[2]}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-green-700 text-white rounded-2xl p-5">
            <p className="text-sm opacity-80">Our Mission</p>
            <h3 className="text-xl font-semibold mt-1">
              Every ingredient deserves a purpose. 🌱
            </h3>
          </div>

        </div>
      </div>

    </section>
  )
}

export default Hero
