import Link from 'next/link'
export default function MoviesPage() {
  const movies = [
    {
      title: "A Coin",
      link: "https://www.bilibili.com/video/BV1bP4y1b78h/?spm_id_from=333.1387.homepage.video_card.click",
      description:
        "A short film created within the USC High Five Productions community. The story centers around the meaning of value and exchange, told through a symbolic journey of a coin.",
      role: "Producer",
      embed: "https://player.bilibili.com/player.html?bvid=BV1bP4y1b78h",
    },
    {
      title: "Other Mini Movie Works",
      link: "#",
      description:
        "Beyond producing A Coin, I also took on roles as an editor and actress in several other student short films, exploring different aspects of indie filmmaking.",
      role: "Editor + Actress",
    },
  ];

  return (
    <main className="flex flex-col items-center min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-12">🎥 My Movies</h1>

      <div className="flex flex-col gap-12 w-full max-w-4xl">
        {movies.map((movie, i) => (
          <div
            key={i}
            className="flex flex-col bg-white shadow rounded-xl p-6 hover:bg-gray-50"
          >
            <h2 className="text-xl font-semibold">
              {movie.link !== "#" ? (
                <Link
                  href={movie.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {movie.title}
                </Link>
              ) : (
                movie.title
              )}
            </h2>

            <p className="text-gray-600 mt-2">{movie.description}</p>
            <p className="text-gray-500 mt-2 text-sm">
              <strong>My role:</strong> {movie.role}
            </p>

            {/* Embedded video for A Coin */}
            {movie.embed && (
              <div className="mt-4">
                <iframe
                  src={movie.embed}
                  width="100%"
                  height="400"
                  scrolling="no"
                  border={0}
                  frameBorder="no"
                  framespacing={0}
                  allowFullScreen
                  className="rounded-lg border"
                ></iframe>
              </div>
            )}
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
