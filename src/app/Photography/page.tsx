import Link from 'next/link'
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-start min-h-screen p-8 bg-gray-50">
      {/* AI bot placeholder */}
      <div className="w-full max-w-xl p-6 border rounded-2xl shadow bg-white text-center">
        <h1 className="text-2xl font-bold mb-2">🤖 AI Xiaoqi</h1>
        <p className="text-gray-600 mb-4">
          Ask me anything about me!
        </p>
        <input
          type="text"
          placeholder="Type a question..."
          className="w-full p-2 border rounded mb-2"
          disabled
        />
        <button
          className="w-full bg-blue-500 text-white py-2 rounded disabled:opacity-50"
          disabled
        >
          Send
        </button>
      </div>

      {/* Slogan */}
      <p className="mt-4 text-lg font-semibold text-gray-700 italic">
        I Only Do Cool Things
      </p>

      {/* Categories grid */}
      <div className="mt-12 grid grid-cols-2 gap-6 text-center">
        <a href="/projects" className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100">
          Projects
        </a>
        <a href="/papers" className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100">
          Papers
        </a>
        <a href="/education" className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100">
          Education
        </a>
        <a href="/movies" className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100">
          Movies
        </a>
        <a href="/games" className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100">
          Games
        </a>
        <a href="/photography" className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100">
          Photography
        </a>
      </div>

      {/* Contact button */}
      <Link
        href="/contact"
        className="mt-12 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700"
      >
        Contact Me
      </Link>
    </main>
  );
}

