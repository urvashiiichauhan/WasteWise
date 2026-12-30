
function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-[#f8faf6] p-7 rounded-2xl border border-green-100 hover:shadow-lg hover:-translate-y-1 transition duration-300">

      <span className="text-4xl">{icon}</span>

      <h3 className="font-bold text-lg mt-5 text-[#183b2b]">
        {title}
      </h3>

      <p className="text-gray-500 text-sm mt-3 leading-relaxed">
        {description}
      </p>

    </div>
  )
}

export default FeatureCard
