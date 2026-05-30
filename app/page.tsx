import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen px-8 bg-black text-white">

      <section className="max-w-5xl mx-auto pt-32">
        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
          Welcome to
        </p>

        <h1 className="text-7xl md:text-8xl font-bold leading-tight">
          Tilak&apos;s AI Lab
        </h1>

        <p className="text-2xl text-gray-400 mt-6">
          Projects • Experiments • Roadmaps
        </p>

        <p className="max-w-2xl mt-8 text-lg text-gray-500">
          A place where I document my AI journey, build side projects,
          experiment with new technologies, and share roadmaps that help me
          learn and grow.
        </p>

        <div className="flex gap-4 mt-10">
          <button className="px-6 py-3 rounded-xl bg-white text-black font-medium">
            Explore AI Time
          </button>

          <button className="px-6 py-3 rounded-xl border border-gray-700">
            View Roadmaps
          </button>
        </div>
      </section>
      <section className="max-w-5xl mx-auto mt-32">
  <h2 className="text-3xl font-bold mb-8">
    Explore
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition">
      <div className="text-4xl mb-4">🤖</div>
      <h3 className="text-xl font-semibold mb-3">
        AI Time
      </h3>
      <p className="text-gray-400">
        AI projects, experiments, prompts, agents, and automation workflows.
      </p>
    </div>

    <div className="border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition">
      <div className="text-4xl mb-4">🗺️</div>
      <h3 className="text-xl font-semibold mb-3">
        Roadmaps
      </h3>
      <p className="text-gray-400">
        Learning paths, resources, progress tracking, and AI journeys.
      </p>
    </div>

    <div className="border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition">
      <div className="text-4xl mb-4">💻</div>
      <h3 className="text-xl font-semibold mb-3">
        Code & Fun
      </h3>
      <p className="text-gray-400">
        Weekend projects, scripts, APIs, dashboards, and random experiments.
      </p>
    </div>

  </div>
</section>
    </main>
  );
}