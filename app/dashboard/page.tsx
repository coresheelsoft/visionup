export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Your Progress Dashboard</h1>
      
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm font-semibold">TOTAL EXERCISES</p>
          <p className="text-4xl font-bold text-indigo-600 mt-2">24</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm font-semibold">THIS WEEK</p>
          <p className="text-4xl font-bold text-green-600 mt-2">8</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm font-semibold">STREAK DAYS</p>
          <p className="text-4xl font-bold text-orange-600 mt-2">7</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm font-semibold">VISION SCORE</p>
          <p className="text-4xl font-bold text-purple-600 mt-2">78%</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Coming Soon</h2>
        <p className="text-gray-600">Progress charts, detailed analytics, and personalized recommendations will appear here.</p>
      </div>
    </div>
  )
}
