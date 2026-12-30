
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeatureCard from './components/FeatureCard'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
function Home() {
  const features = [
    {
      icon: "📦",
      title: "Inventory Management",
      description: "Keep track of ingredients and available stock."
    },
    {
      icon: "⏰",
      title: "Expiry Notifications",
      description: "Stay informed about ingredients nearing expiry."
    },
    {
      icon: "🤖",
      title: "AI Predictions",
      description: "Estimate future demand using intelligent insights."
    },
    {
      icon: "📈",
      title: "Waste Analytics",
      description: "Understand waste patterns and improve decisions."
    }
  ]

  return (
    <>
      <Navbar />
      <Hero />

      <section id="features" className="bg-white px-6 md:px-16 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-green-700 font-semibold">OUR FEATURES</p>
          <h2 className="text-4xl font-bold mt-3">
            Everything Your Kitchen Needs
          </h2>
          <p className="text-gray-500 mt-4">
            Simple tools to make food management smarter and more sustainable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <section id="how" className="px-6 md:px-16 py-20">
        <div className="text-center">
          <p className="text-green-700 font-semibold">HOW IT WORKS</p>
          <h2 className="text-4xl font-bold mt-3">
            A Smarter Way to Manage Food
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {[
            ["01", "Add Your Inventory", "Record your ingredients and available stock."],
            ["02", "Get Smart Insights", "Monitor expiry dates and understand demand."],
            ["03", "Reduce Food Waste", "Make informed decisions and save resources."]
          ].map((step) => (
            <div key={step[0]} className="bg-white p-8 rounded-3xl shadow-sm border border-green-100">
              <span className="text-4xl font-bold text-green-200">{step[0]}</span>
              <h3 className="text-xl font-bold mt-5">{step[1]}</h3>
              <p className="text-gray-500 mt-3">{step[2]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-6 md:mx-16 mb-20 bg-green-800 rounded-[30px] px-8 py-16 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold">
          Let's Build a Waste-Free Future.
        </h2>
        <p className="mt-5 text-green-100">
          Make every ingredient count. Start your smarter journey with WasteWise.
        </p>
        <button className="mt-8 bg-white text-green-800 px-8 py-3 rounded-full font-semibold">
          Get Started →
        </button>
      </section>

      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <Dashboard />
              <Footer />
            </>
          }
        />
        <Route
  path="/inventory"
  element={
    <>
      <Navbar />
      <Inventory />
      <Footer />
    </>
  }
/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
