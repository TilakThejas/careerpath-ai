import Link from "next/link";

export default function AITimePage() {
  return (
    <main className="min-h-screen pt-10">
      <h1 className="text-5xl font-bold mb-4">
        🤖 AI Time
      </h1>

      <p className="text-gray-400 mb-10">
        AI projects, experiments, and automation.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        <Link href="/ai-time/careerpath">
          <div className="border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition cursor-pointer h-full">

            <h2 className="text-2xl font-semibold mb-3">
              CareerPath AI
            </h2>

            <p className="text-gray-400 mb-4">
              Generate personalized career roadmaps based on a user's goal,
              level, and timeline.
            </p>

            <div className="text-sm text-gray-500">
              Next.js • OpenAI • PDF Generation
            </div>

          </div>
        </Link>

      </div>
    </main>
  );
}