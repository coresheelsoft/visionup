export default function AboutPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-gray-900">About VisionUp</h1>
      
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
        <p className="text-gray-700 leading-relaxed">
          VisionUp is dedicated to helping people improve their eye health and vision naturally. 
          Developed by professional ophthalmologists with 20+ years of experience, our app provides 
          scientifically-proven exercises and training plans to combat digital eye strain, improve focus, 
          and enhance overall vision quality.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Features</h2>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start gap-3">
            <span className="text-2xl">✓</span>
            <span><strong>50+ Professional Exercises</strong> - Designed by ophthalmologists for various eye conditions</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-2xl">✓</span>
            <span><strong>AI-Personalized Plans</strong> - Smart recommendations based on your eye health goals</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-2xl">✓</span>
            <span><strong>Progress Tracking</strong> - Monitor your vision improvement with detailed analytics</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-2xl">✓</span>
            <span><strong>Free to Start</strong> - Access basic exercises at no cost</span>
          </li>
        </ul>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimer</h2>
        <p className="text-gray-700 italic">
          VisionUp is a wellness tool, not a medical device. Please consult your eye doctor before 
          starting any vision training program. Results may vary based on individual factors.
        </p>
      </div>
    </div>
  )
}
