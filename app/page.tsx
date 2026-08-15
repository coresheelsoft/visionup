'use client'

import Link from 'next/link'

export default function Home() {
  const features = [
    { title: '50+ Eye Exercises', description: 'Professionally designed exercises for all eye conditions', icon: '🎯' },
    { title: 'AI Personalization', description: 'Tailored training plans based on your needs', icon: '🤖' },
    { title: 'Progress Tracking', description: 'Monitor your vision improvement over time', icon: '📊' },
    { title: 'Daily Reminders', description: 'Stay consistent with guided reminders', icon: '⏰' },
  ]

  return (
    <div className="space-y-12">
      <section className="text-center py-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Welcome to VisionUp</h1>
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Transform your eye health with scientifically-designed exercises. Fight digital eye strain, 
          improve focus, and see the world clearly again.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition">
            Start Free Trial
          </button>
          <button className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-3 rounded-lg font-semibold transition">
            Learn More
          </button>
        </div>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <div key={feature.title} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-4xl mb-3">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-12">
        <Link href="/exercises" className="group block bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
          <div className="text-5xl mb-4">🎨</div>
          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition">Eye Exercises</h3>
          <p className="text-gray-600 mt-2">Browse and start our exercise library</p>
        </Link>

        <Link href="/dashboard" className="group block bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
          <div className="text-5xl mb-4">📈</div>
          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition">Dashboard</h3>
          <p className="text-gray-600 mt-2">Track your progress and stats</p>
        </Link>

        <Link href="/about" className="group block bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
          <div className="text-5xl mb-4">👨‍⚕️</div>
          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition">About</h3>
          <p className="text-gray-600 mt-2">Learn about our science</p>
        </Link>
      </section>

      <section className="bg-white rounded-lg shadow-md p-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Trusted by Millions</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-4xl font-bold text-indigo-600">3M+</div>
            <p className="text-gray-600 mt-2">Users Worldwide</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-600">50+</div>
            <p className="text-gray-600 mt-2">Professional Exercises</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-600">20+</div>
            <p className="text-gray-600 mt-2">Years of Research</p>
          </div>
        </div>
      </section>
    </div>
  )
}
