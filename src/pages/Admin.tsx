import { useEffect, useState } from "react"
import { Navigate, useNavigate } from "react-router-dom"

type Blog = {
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
  konten?: any[]
}

type BlogForm = {
  judul: string
  slug: string
  artikel: string
  gambar: string
  gambar_alt: string
  meta_title: string
  meta_description: string
  tags: string 
  kategori: string
  author?: string
  reading_time?: string
}


const Admin = () => {
  const API_URL = "http://localhost:3001/articles"
  const isAdmin = localStorage.getItem("admin")
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null)
  const [newBlog, setNewBlog] = useState<BlogForm | null>(null)
  const navigate = useNavigate()
  const [editingTags, setEditingTags] = useState<string>("")

  useEffect(() => {
    if (editingBlog) setEditingTags(editingBlog.tags.join(","))
  }, [editingBlog])

  const handleLogout = () => {
    localStorage.removeItem("admin")
    navigate("/admin/login")
  }

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setBlogs(data))
  }, [])

  const handleDelete = async (id: string) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" })
    setBlogs(prev => prev.filter(blog => blog.id !== id))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingBlog) return

    const updatedBlog = {
      ...editingBlog,
      tags: editingTags.split(",").map(t => t.trim()).filter(t => t !== ""),
    }

    await fetch(`${API_URL}/${editingBlog.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedBlog)
    })

    setBlogs(prev =>
      prev.map(blog => (blog.id === editingBlog.id ? updatedBlog : blog))
    )
    setEditingBlog(null)
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newBlog) return

    const payload: Omit<Blog, "id"> = {
      judul: newBlog.judul,
      slug: newBlog.slug,
      tanggal: new Date().toISOString().split("T")[0],
      artikel: newBlog.artikel,
      gambar: newBlog.gambar.trim(),
      gambar_alt: newBlog.gambar_alt,
      meta_title: newBlog.meta_title,
      meta_description: newBlog.meta_description,
      tags: newBlog.tags
        .split(",")
        .map(t => t.trim())
        .filter(t => t !== ""),
      kategori: newBlog.kategori,

      author: "Admin",
      reading_time: "5 menit",
      konten: []
    }

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })

    const created = await res.json()
    setBlogs(prev => [...prev, created])
    setNewBlog(null)
  }

  if (!isAdmin) return <Navigate to="/admin/login" />

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6 uppercase text-center text-slate-700">Admin Dashboard</h1>
      <div className="flex justify-end mb-10">
        <button onClick={handleLogout} className="py-2 px-4 bg-red-600 text-white rounded font-semibold text-sm">
          Logout
        </button>
      </div>

      {/* Form Edit */}
      {editingBlog && (
        <form className="mb-8 space-y-4" onSubmit={handleSave}>
          <input type="text" placeholder="Judul" value={editingBlog.judul} onChange={e => setEditingBlog({...editingBlog, judul: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Slug" value={editingBlog.slug} onChange={e => setEditingBlog({...editingBlog, slug: e.target.value})} className="border p-2 w-full" />
          <textarea placeholder="Isi Artikel" value={editingBlog.artikel} onChange={e => setEditingBlog({...editingBlog, artikel: e.target.value})} className="border p-2 w-full" rows={4}></textarea>
          <input type="text" placeholder="URL Gambar" value={editingBlog.gambar} onChange={e => setEditingBlog({...editingBlog, gambar: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Alt Gambar" value={editingBlog.gambar_alt} onChange={e => setEditingBlog({...editingBlog, gambar_alt: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Meta Title" value={editingBlog.meta_title} onChange={e => setEditingBlog({...editingBlog, meta_title: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Meta Description" value={editingBlog.meta_description} onChange={e => setEditingBlog({...editingBlog, meta_description: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Tags (pisahkan koma)" value={editingTags} onChange={e => setEditingTags(e.target.value)} className="border p-2 w-full" />
          <input type="text" placeholder="Kategori" value={editingBlog.kategori} onChange={e => setEditingBlog({...editingBlog, kategori: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="author" value={editingBlog.author} onChange={e => setEditingBlog({...editingBlog, author: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Reading Time" value={editingBlog.reading_time} onChange={e => setEditingBlog({...editingBlog, reading_time: e.target.value})} className="border p-2 w-full" />
          <button type="submit" className="text-sm text-white bg-black px-4 py-2">Simpan</button>
        </form>
      )}

      {/* Form Tambah */}
      {newBlog && (
        <form onSubmit={handleCreate} className="mb-8 space-y-4 border-4 p-4">
          <input type="text" value={newBlog.judul} onChange={e => setNewBlog({...newBlog, judul: e.target.value})} placeholder="Judul" className="border p-2 w-full" />
          <input type="text" value={newBlog.slug} onChange={e => setNewBlog({...newBlog, slug: e.target.value})} placeholder="Slug" className="border p-2 w-full" />
          <textarea value={newBlog.artikel} onChange={e => setNewBlog({...newBlog, artikel: e.target.value})} placeholder="Isi Artikel" className="border p-2 w-full" rows={6}></textarea>
          <input type="text" placeholder="URL Gambar" value={newBlog.gambar} onChange={e => setNewBlog({...newBlog, gambar: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Alt Gambar" value={newBlog.gambar_alt} onChange={e => setNewBlog({...newBlog, gambar_alt: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Meta Title" value={newBlog.meta_title} onChange={e => setNewBlog({...newBlog, meta_title: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Meta Description" value={newBlog.meta_description} onChange={e => setNewBlog({...newBlog, meta_description: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Tags (pisahkan koma)" value={newBlog.tags} onChange={e => setNewBlog({...newBlog, tags: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Kategori" value={newBlog.kategori} onChange={e => setNewBlog({...newBlog, kategori: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="author" value={newBlog.author} onChange={e => setNewBlog({...newBlog, author: e.target.value})} className="border p-2 w-full" />
          <input type="text" placeholder="Reading Time" value={newBlog.reading_time} onChange={e => setNewBlog({...newBlog, reading_time: e.target.value})} className="border p-2 w-full" />
          <button type="submit" className="bg-black text-white px-4 py-2 text-sm">Simpan</button>
        </form>
      )}

      <button onClick={() => setNewBlog({
          judul: "",
          slug: "",
          artikel: "",
          gambar: "",
          gambar_alt: "",
          meta_title: "",
          meta_description: "",
          tags: "",
          kategori: "",
          author: "",
          reading_time: ""
      })} className="text-white px-4 py-2 bg-green-600 font-semibold rounded-lg">Tambah Artikel</button>

      <ul className="space-y-4 mt-6">
        <h1 className="text-2xl font-bold text-center uppercase mb-10">Daftar Artikel</h1>
        {blogs.map(blog => (
          <li key={blog.id} className="shadow-lg border-slate-500 p-4 rounded flex justify-between items-center">
            <div>
              <h3 className="font-semibold">{blog.judul}</h3>
              <p className="text-sm text-gray-500">{blog.tanggal}</p>
            </div>
            <span className="text-xs text-gray-400">ID:{blog.id}</span>
            <button onClick={() => handleDelete(blog.id)} className="text-xs py-2 px-2 bg-red-600 text-white rounded-md">Hapus</button>
            <button onClick={() => setEditingBlog(blog)} className="text-xs py-2 px-4 bg-orange-400 text-white rounded-md">Edit</button>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-gray-500">Kelola Admin Dari Sini</p>
    </div>
  )
}

export default Admin
