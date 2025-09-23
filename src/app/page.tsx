import Link from 'next/link'
import Chat from "../components/Chat";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-start min-h-screen p-8 bg-gray-50">
      {/* AI Agent */}
      <h1 className="text-3xl font-bold mb-4">🤖 AI Xiaoqi</h1>
      <Chat />

      {/* Slogan */}
      <p className="mt-4 text-lg font-semibold text-gray-700 italic">
        I Only Do Cool Things
      </p>

      {/* Categories grid */}
      <div className="mt-12 grid grid-cols-2 gap-6 text-center">
        <Link
          href="/Projects"
          className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100"
        >
          Projects
        </Link>
        <Link
          href="/Papers"
          className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100"
        >
          Papers
        </Link>
        <Link
          href="/Education"
          className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100"
        >
          Education
        </Link>
        <Link
          href="/Movies"
          className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100"
        >
          Movies
        </Link>
        <Link
          href="/Games"
          className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100"
        >
          Games
        </Link>
        <Link
          href="/Photography"
          className="p-6 border rounded-xl shadow bg-white hover:bg-gray-100"
        >
          Photography
        </Link>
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
