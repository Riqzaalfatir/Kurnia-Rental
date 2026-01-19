import { Link } from "react-router-dom"

type Blog = {
  id: string
  judul: string
  slug: string
  tanggal: string
  artikel: string
  gambar: string
  gambar_alt: string
  tags: string[]
  kategori: string
}

type Props = {
  blog: Blog
  variant: "featured" | "small"
}

export default function BlogCard({ blog, variant }: Props) {
  const articleUrl = `/artikel/${blog.slug}`

  if (variant === "featured") {
    return (
      <article className="group">
        <Link to={articleUrl}>
          <div className="overflow-hidden rounded-sm">
            <img
              src={blog.gambar || "/images/placeholder.webp"}
              alt={blog.gambar_alt || blog.judul}
              className="w-full h-60 sm:h-72 md:h-80 lg:h-105 object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        <p className="text-sm text-gray-500 mt-4">
          {blog.tanggal}
        </p>

        <h2 className="text-2xl font-semibold mt-2 leading-tight">
          <Link to={articleUrl} className="hover:underline">
            {blog.judul}
          </Link>
        </h2>

        <p className="text-gray-600 mt-3 line-clamp-2">
          {blog.artikel}
        </p>

        <div className="flex gap-2 mt-4">
          {blog.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs rounded-full bg-gray-100"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    )
  }

  return (
    <article className="flex flex-col sm:flex-row gap-4 group">
      <Link to={articleUrl}>
        <img
          src={blog.gambar || "/images/placeholder.webp"}
          alt={blog.gambar_alt || blog.judul}
          className="w-full h-48 sm:w-240 sm:h-32 rounded-sm object-cover shrink-0"
        />
      </Link>

      <div>
        <p className="text-xs text-gray-500 mb-2">
          {blog.tanggal}
        </p>

        <h3 className="font-medium leading-snug line-clamp-2 group-hover:underline">
          <Link to={articleUrl}>
            {blog.judul}
          </Link>
        </h3>

        <p className="text-gray-600 text-xs mt-3 line-clamp-2 mb-6">
          {blog.artikel}
        </p>

        <div className="flex gap-2 mt-2">
          {blog.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-0.5 text-[10px] rounded-full bg-gray-100"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
