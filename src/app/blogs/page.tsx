// src/app/blogs/page.tsx
import Image from "next/image";
import Link from "next/link";

type Post = {
  title?: string;
  slug?: string;
  date?: string;
  cover?: string;
  excerpt?: string;
};

const POSTS: Post[] = [
  {
    title: "Rejoindre la communauté",
    cover: "/mock/p11.jpg",
    excerpt: "Partage, événements, inspirations.",
  },
  {
    title: "Nos valeurs",
    cover: "/mock/p13.jpg",
    excerpt: "Respect du corps, communauté, progression.",
  },
  // ...
];

// util safe: retourne une string même si la valeur est undefined/null
const s = (v?: string) => (typeof v === "string" ? v : "");

// slugify sûr (accents, espaces, ponctuation, etc.)
const slugify = (input?: string) =>
  s(input)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function BlogsPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-10 md:py-14">
      <h1 className="text-3xl md:text-4xl font-semibold mb-8">Communauté</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {POSTS.map((p, i) => {
          const title = s(p.title) || `Article ${i + 1}`;
          const slug = p.slug || slugify(title) || `post-${i + 1}`;
          const href = `/blogs/${slug}`;
          const cover = s(p.cover) || "/mock/p11.jpg";
          const excerpt = s(p.excerpt);

          return (
            <Link key={href} href={href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
                <Image src={cover} alt={title} fill className="object-cover" />
              </div>
              <h3 className="mt-3 text-lg font-medium">{title}</h3>
              {excerpt && <p className="text-sm text-gray-600 mt-1">{excerpt}</p>}
            </Link>
          );
        })}
      </div>
    </main>
  );
}
