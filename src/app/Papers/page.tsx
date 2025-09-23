import Link from 'next/link'
export default function PapersPage() {
  return (
    <main className="flex flex-col items-center justify-start min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">📄 My Papers</h1>
      <p className="text-gray-700 mb-8 max-w-2xl text-center">
        A collection of my academic work and contributions.
      </p>

      <div className="grid gap-6 w-full max-w-3xl">
        {/* Paper 1 */}
        <div className="p-6 bg-white shadow rounded-xl hover:bg-gray-50">
          <h2 className="text-xl font-semibold">
            <Link
              href="https://drpress.org/ojs/index.php/HSET/article/view/10294"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Optimization of Ambient Acoustics in Los Angeles Restaurant by Material Selection
            </Link>
          </h2>
          <p className="text-gray-600 mt-2">
            Published as an extension of my final project in the USC graduate class
            <em> Acoustics (ECE)</em>. The paper explores the acoustic characteristics of a
            restaurant and applies noise reduction techniques using ODEON software.
          </p>
          <p className="text-gray-500 mt-2 text-sm">
            <strong>My role:</strong> Led the extension from class project to publication,
            performed acoustic modeling, and refined analysis for journal submission.
          </p>
        </div>

        {/* Paper 2 */}
        <div className="p-6 bg-white shadow rounded-xl hover:bg-gray-50">
          <h2 className="text-xl font-semibold">
            <Link
              href="https://pubs.acs.org/doi/abs/10.1021/acsnano.4c16874"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Strain-Insensitive, Air-Stable Stretchable Carbon Nanotube-Based Synaptic
              Transistors Array via Direct Microfabrication for Neuromorphic Computing
            </Link>
          </h2>
          <p className="text-gray-600 mt-2">
            Published in <em>ACS Nano</em>, developed during my undergrad while working in
            the USC Nano Lab. The paper presents a stretchable synaptic transistor array
            for neuromorphic computing applications.
          </p>
          <p className="text-gray-500 mt-2 text-sm">
            <strong>My role:</strong> Contributed to device fabrication experiments,
            electrical testing, and data collection that supported the PhD researcher’s
            project, leading to co-authorship.
          </p>
        </div>
      </div>

      {/* Back to home */}
      <Link
        href="/"
        className="mt-12 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700"
      >
        ← Back to Home
      </Link>
    </main>
  );
}
