import Link from 'next/link'
export default function EducationPage() {
  const timeline = [
    {
      year: "2020 Fall",
      title: "Industrial & Systems Engineering (USC-SUST, Shenzhen, Guangdong, China)",
      desc: "Started out thinking I’d optimize factories and logistics. Turns out I mostly optimized my sleep schedule.",
    },
    {
      year: "2021 Spring",
      title: "Civil Engineering (USC, Hangzhou, Zhejiang, China)",
      desc: "Decided to build bridges. Quickly realized I preferred building circuits to building roads.",
    },
    {
      year: "2021 Fall – 2022 Spring",
      title: "Electrical & Computer Engineering (USC, Los Angeles, CA, US)",
      desc: "Found something more hardcore.",
    },
    {
      year: "2022 Spring",
      title: "Electrical & Computer Engineering, Applied & Computational Mathematics (USC, Los Angeles, CA, US)",
      desc: "Because one major wasn’t painful enough.",
    },
    {
      year: "2022 Spring – 2023 Fall",
      title: "Electrical & Computer Engineering, Applied & Computational Mathematics, 3D Animation Minor (USC, Los Angeles, CA, US)",
      desc: "Tried to become Pixar’s next star. Dropped it junior year after realizing a day only has 24 hours.",
    },
    {
      year: "2023–2024",
      title: "Electrical & Computer Engineering, Applied & Computational Mathematics (USC, Los Angeles, CA, US)",
      desc: "Graduated with two majors I love. Because if you suffer, suffer twice.",
    },
    {
      year: "2024 Fall",
      title: "Gap Semester (Shanghai, China)",
      desc: "Explored deep learning and microelectronics and all types of Chinese food.",
    },
    {
      year: "2025 Spring – Present",
      title: "M.S. in Electrical & Computer Engineering (CMU, Pittsburgh, PA, US)",
      desc: "Now at CMU: a TA for ECE, RA in Xu Lab (SCS), RA in NeuroMechatronics Lab. My heart is in the work, literally.",
    },
    {
      year: "Future",
      title: "To Be Continued...",
      desc: "Who knows where my next station is?",
    },
  ];

  return (
    <main className="flex flex-col items-center min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-12">🎓 My Education Journey</h1>
      <p className="text-gray-600 mb-12 italic text-center max-w-2xl">
        Collecting knowledge like Pokémon: if it looked interesting and challenging, I signed up for it…
      </p>
      <div className="relative border-l-4 border-blue-600 w-full max-w-3xl">
        {timeline.map((item, i) => (
          <div key={i} className="mb-12 ml-6">
            <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-1.5 mt-2.5"></div>
            <time className="block text-sm text-gray-500">{item.year}</time>
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="text-gray-700">{item.desc}</p>
          </div>
        ))}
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
