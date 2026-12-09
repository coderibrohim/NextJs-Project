import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Salom, Next.js!</h1>
      <p>Bu mening birinchi sahifam.</p>
      <Link href="/about" className="text-blue-900">About sahifasiga o'tish</Link>
    </main>
  );
}
