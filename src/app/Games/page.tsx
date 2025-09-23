import Link from 'next/link'
export default function GamesPage() {
  const games = [
    {
      title: "CAniTor",
      link: "https://globalgamejam.org/games/2025/placeholder-3",
      description:
        "Become a cat-bot and clean your home. A Metroidvania game where you use bubble-related abilities to explore the level.",
      role: "Visual Designer + UI Interface Programmer",
      platform: "Windows",
      demo: "1w9k8DTVayAbz4wO9ubxieZVeZpqRIAqi", // ✅ your file ID
    },
    {
      title: "Pieces of Laughter",
      link: "https://globalgamejam.org/games/2024/fantastic-fantasy-x4-0",
      description:
        "Created for Global Game Jam 2024. The game revolves around recalling laughter-filled moments in the life of the main character through photos. Gameplay involves puzzle-solving across 4 unique scenes.",
      role: "Visual Designer",
      preview:
        "https://globalgamejam.org/sites/default/files/styles/game_sidebar__normal/public/game/featured_image/2024/01/56867.png",
      platform: "Windows / Mac",
    },
    {
      title: "SEED001",
      link: "#",
      description:
        "A 2D/3D platformer puzzle game exploring Unity’s tools in a dystopian Sci-Fi world. Traverse dimensions in a world of simple geometry where danger and opportunity await.",
      role: "Visual Designer",
      preview:
        "https://unity.com/sites/default/files/styles/max_1300x1300/public/2021-08/unity-default.png",
      platform: "Windows",
    },
  ];

  return (
    <main className="flex flex-col items-center min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-12">🎮 My Games</h1>

      <div className="flex flex-col gap-12 w-full max-w-4xl">
        {games.map((game, i) => (
          <div
            key={i}
            className="flex flex-col bg-white shadow rounded-xl p-6 hover:bg-gray-50"
          >
            {/* Text section */}
            <div>
              <h2 className="text-xl font-semibold">
                <Link
                  href={game.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {game.title}
                </Link>
              </h2>
              <p className="text-gray-600 mt-2">{game.description}</p>
              <p className="text-gray-500 mt-2 text-sm">
                <strong>My role:</strong> {game.role}
              </p>
              <p className="text-gray-500 mt-2 text-sm">
                <strong>Platform:</strong> {game.platform}
              </p>

              {/* Embedded demo video for CAniTor */}
              {game.demo && (
                <div className="mt-4">
                  <iframe
                    src={`https://drive.google.com/file/d/${game.demo}/preview`}
                    width="100%"
                    height="400"
                    allow="autoplay; fullscreen"
                    className="rounded-lg border"
                  ></iframe>
                </div>
              )}
            </div>

            {/* Preview image only if available */}
            {!game.demo && game.preview && (
              <div className="w-full mt-4">
                <img
                  src={game.preview}
                  alt={`${game.title} preview`}
                  className="w-full max-h-60 object-cover rounded-lg border"
                />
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
