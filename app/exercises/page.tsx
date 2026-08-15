export default function ExercisesPage() {
  const exercises = [
    { id: 1, name: 'Eye Focus Shift', duration: '5 min', difficulty: 'Easy' },
    { id: 2, name: 'Peripheral Vision', duration: '8 min', difficulty: 'Medium' },
    { id: 3, name: 'Eye Relaxation', duration: '10 min', difficulty: 'Easy' },
    { id: 4, name: 'Double Vision Relief', duration: '7 min', difficulty: 'Medium' },
    { id: 5, name: 'Shortsightedness Training', duration: '12 min', difficulty: 'Hard' },
    { id: 6, name: 'Longsightedness Training', duration: '12 min', difficulty: 'Hard' },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Eye Exercises Library</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exercises.map((exercise) => (
          <div key={exercise.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer group">
            <h3 className="text-xl font-semibold text-gray-900 group-hover:text-indigo-600 transition">
              {exercise.name}
            </h3>
            <div className="mt-4 space-y-2 text-gray-600">
              <p>⏱️ Duration: {exercise.duration}</p>
              <p>📊 Difficulty: <span className="font-semibold">{exercise.difficulty}</span></p>
            </div>
            <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition">
              Start Exercise
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
