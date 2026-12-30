
function Inventory() {
  const ingredients = [
    {
      name: "Fresh Tomatoes",
      category: "Vegetables",
      quantity: "12 kg",
      expiry: "2 days left",
      status: "Expiring Soon",
    },
    {
      name: "Whole Milk",
      category: "Dairy",
      quantity: "8 litres",
      expiry: "Tomorrow",
      status: "Critical",
    },
    {
      name: "Basmati Rice",
      category: "Grains",
      quantity: "25 kg",
      expiry: "6 months left",
      status: "Fresh",
    },
    {
      name: "Fresh Spinach",
      category: "Vegetables",
      quantity: "3 kg",
      expiry: "3 days left",
      status: "Fresh",
    },
    {
      name: "Cheddar Cheese",
      category: "Dairy",
      quantity: "5 kg",
      expiry: "5 days left",
      status: "Fresh",
    },
  ]

  const statusStyle = {
    "Fresh": "bg-green-100 text-green-700",
    "Expiring Soon": "bg-yellow-100 text-yellow-700",
    "Critical": "bg-red-100 text-red-700",
  }

  return (
    <div className="min-h-screen bg-[#f8faf6] p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-10">
          <div>
            <p className="text-green-700 font-semibold">KITCHEN MANAGEMENT</p>
            <h1 className="text-3xl md:text-4xl font-bold text-[#183b2b] mt-2">
              Inventory
            </h1>
            <p className="text-gray-500 mt-2">
              Manage your ingredients and monitor expiry dates.
            </p>
          </div>

          <button className="bg-green-800 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-900">
            + Add Ingredient
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-green-100">
            <p className="text-gray-500">Total Ingredients</p>
            <h2 className="text-3xl font-bold mt-3 text-green-900">05</h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-green-100">
            <p className="text-gray-500">Expiring Soon</p>
            <h2 className="text-3xl font-bold mt-3 text-yellow-600">02</h2>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-green-100">
            <p className="text-gray-500">Fresh Stock</p>
            <h2 className="text-3xl font-bold mt-3 text-green-700">03</h2>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-green-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-green-100">
            <h2 className="text-xl font-bold text-[#183b2b]">
              Ingredient List
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Overview of your current kitchen stock
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[650px]">
              <thead className="bg-green-50 text-gray-600 text-sm">
                <tr>
                  <th className="p-5">Ingredient</th>
                  <th className="p-5">Category</th>
                  <th className="p-5">Quantity</th>
                  <th className="p-5">Expiry</th>
                  <th className="p-5">Status</th>
                </tr>
              </thead>

              <tbody>
                {ingredients.map((item) => (
                  <tr key={item.name} className="border-t border-green-50">
                    <td className="p-5 font-semibold text-[#183b2b]">
                      {item.name}
                    </td>
                    <td className="p-5 text-gray-600">{item.category}</td>
                    <td className="p-5 text-gray-600">{item.quantity}</td>
                    <td className="p-5 text-gray-600">{item.expiry}</td>
                    <td className="p-5">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[item.status]}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Inventory
