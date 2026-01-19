import { useParams, Link } from "react-router-dom";
import db from '../data/db.json'

type KontenItem =
    | { type: "paragraph"; text: string }
    | { type: "heading"; level: 2 | 3; text: string }
    | { type: "list"; items: string[] }

type Article = {
    id: string
    judul: string
    slug: string
    tanggal: string
    artikel: string
    gambar: string
    gambar_alt: string
    meta_title: string
    meta_description: string
    tags: string[]
    kategori: string
    author?: string
    reading_time?: string
    konten?: KontenItem[] 
}

const DetailArticle = () => {
    const { slug } = useParams()

    const article = (db.articles as Article[]).find(
        a => a.slug === slug
    )

    if (!article) {
        return(
            <div className="py-32 text-center text-gray-500">Artikel Tidak Ditemukan</div>
        )
    }

    return (
        <section className="max-w-4xl mx-auto px-4 py-20">

            <nav className="text-sm text-gray-500 mb-6">
                <Link to="/" className="hover:underline">Home</Link>
                <span className="mx-2">/</span>
                <span>{article.kategori}</span>
            </nav>

            <h1 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900">{article.judul}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mt-4">
                <time dateTime={article.tanggal}>
                    {new Date(article.tanggal) .toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    })}
                </time>
                    <span>•</span>
                    <span className="text-blue-600 font-medium">{article.author}</span>
            </div>

            <div className="mt-8">
                <img src={article.gambar} alt={article.gambar_alt} className="w-full h-90 object-cover rounded-lg" />
            </div>

            <p className="mt-8 text-lg text-gray-700 leading-relaxed">{article.artikel}</p>

            {/* CONTENT */}
            <article className="mt-12 space-y-6 text-gray-800">
                {article.konten && article.konten.length > 0 ? (
                    article.konten.map((item, index) => {
                        switch (item.type) {
                            case "heading":
                                return item.level === 2 ? (
                                    <h2 key={index} className="mt-12 mb-4 text-2xl font-bold text-gray-900">{item.text}</h2>
                                ):(
                                    <h3 key={index} className="mt-8 mb-3 text-xl font-semibold text-gray-900">{item.text}</h3>
                                )
                            case "paragraph":
                                return(
                                    <p key={index}  className="leading-relaxed text-lg text-gray-700">{item.text}</p>
                                )
                            case "list":
                                return(
                                    <ul key={index} className="list-disc pl-6 space-y-2 text-gray-700">
                                        {item.items.map((li, i) => (
                                            <li key={i} className="leading-relaxed">{li}</li>
                                        ))}
                                    </ul>
                                )
                                default:
                                    return null
                        }
                    }) 
                ) : (
                    <p className="leading-relaxed text-lg text-gray-700">{article.artikel}</p>
                )}
            </article>

            <div className="mt-12 flex flex-wrap gap-2">
                {article.tags.map((tag, i) => (
                    <span key={i} className="px-4 py-1 text-sm rounded-full bg-gray-100 text-gray-700">#{tag}</span>
                ))}
            </div>

            <hr className="my-16 border-gray-200" />

            <Link to="/" className="text-sm font-medium text-blue-600 hover:underline">Kembali Ke Beranda</Link>
        </section>
    )
}

export default DetailArticle