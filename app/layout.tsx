import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VisionUp - Eye Exercises & Vision Care',
  description: 'Improve your eye health with AI-powered eye exercises and vision training',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
        <nav className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <h1 className="text-3xl font-bold text-indigo-600">👁️ VisionUp</h1>
            <p className="text-gray-600">Eye Exercises & Vision Training</p>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
