import Link from "next/link";

export default async function PostsPage() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    // await new Promise((r) => setTimeout(r, 2000));
  const posts = await res.json();
    console.log(posts);
    
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Postlar</h1>
      <ul className="space-y-2">
        {posts.slice(0, 10).map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`} className="hover:underline">
              {post.id}. {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
