import Counter from "@/components/Counter";
import Link from "next/link";

export default async function PostPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await res.json();

  return (
    <main className="p-6">
      <Link href="/posts" className="hover:underline">
        ← Orqaga
      </Link>
      <h1 className="text-2xl font-bold mt-4 mb-2">{post.title}</h1>
      <p>{post.body}</p>
      <Counter/>
    </main>
  );
}
