import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6">
      <h1 className="text-xl font-bold">
        Tilak's AI Lab
      </h1>

      <div className="flex gap-6">
        <Link href="/roadmaps">Roadmaps</Link>
        <Link href="/ai-time">AI Time</Link>
        <Link href="/code-fun">Code & Fun</Link>
        <Link href="/about">About</Link>
      </div>
    </nav>
  );
}