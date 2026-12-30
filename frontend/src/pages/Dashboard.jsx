
function Dashboard() {
  const stats = [
    {
      title: "Total Ingredients",
      value: "128",
      change: "+12 this week",
      icon: "📦",
    },
    {
      title: "Expiring Soon",
      value: "08",
      change: "Needs attention",
      icon: "⏰",
    },
    {
      title: "Food Waste",
      value: "12.5 kg",
      change: "18% less than last week",
      icon: "♻️",
    },
    {
      title: "Estimated Savings",
      value: "₹4,850",
      change: "This month",
      icon: "💰",
    },
  ]

  const activities = [
    ["🥬", "Fresh spinach added", "2 kg · Today"],
    ["🥛", "Milk nearing expiry", "5 litres · Expires tomorrow"],
    ["🍅", "Tomatoes stock updated", "4 kg · Yesterday"],
    ["🍞", "Bread inventory updated", "12 units · Yesterday"],
  ]

  return (
    <div className="min-h-screen bg-[#f8faf6] p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div>
            <p className="text-green-700 font-semibold">OVERVIEW</p>
            <h1 className="text-3xl md:text-4xl font-bold mt-2 text-[#183b2b]">
              Dashboard
            </h1>
            <p className="text-gray-500 mt-2">
              Welcome back! Here's what's happening in your kitchen.
            </p>
          </div>

          <button className="bg-green-800 text-white px-6 py-3 rounded-xl font-semibold">
            + Add Ingredient
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white p-6 rounded-2xl border border-green-100 shadow-sm"
            >
              <div className="flex justify-between items-center">
                <p className="text-gray-500 text-sm">{stat.title}</p>
                <span className="text-2xl">{stat.icon}</span>
              </div>

              <h2 className="text-3xl font-bold text-[#183b2b] mt-5">
                {stat.value}
              </h2>

              <p className="text-green-700 text-sm mt-3">
                {stat.change}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-8">

          <section className="bg-white p-7 rounded-2xl border border-green-100 shadow-sm">
            <h2 className="text-xl font-bold text-[#183b2b]">
              Recent Activity
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Latest inventory updates
            </p>

            <div className="mt-6 space-y-5">
              {activities.map((activity) => (
                <div key={activity[1]} className="flex items-center gap-4">
                  <div className="bg-green-50 rounded-xl p-3 text-xl">
                    {activity[0]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#183b2b]">
                      {activity[1]}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      {activity[2]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-7 rounded-2xl border border-green-100 shadow-sm">
            <h2 className="text-xl font-bold text-[#183b2b]">
              AI Waste Insights
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Smart suggestions for your kitchen
            </p>

            <div className="mt-6 bg-green-50 rounded-xl p-5">
              <span className="text-2xl">🤖</span>
              <h3 className="font-bold text-green-900 mt-3">
                Reduce vegetable waste
              </h3>
              <p className="text-green-800 text-sm mt-2 leading-relaxed">
                Your vegetable waste is higher than usual.
                Consider adjusting your next purchase based on
                current stock levels.
              </p>
            </div>

            <div className="mt-4 bg-amber-50 rounded-xl p-5">
              <span className="text-2xl">💡</span>
              <h3 className="font-bold text-amber-900 mt-3">
                Expiry Alert
              </h3>
              <p className="text-amber-800 text-sm mt-2">
                Check ingredients that are nearing their expiry dates.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}

export default Dashboard
