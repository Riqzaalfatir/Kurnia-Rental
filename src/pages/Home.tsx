import { useEffect, useState } from "react"
import { HiCheckCircle } from "react-icons/hi"
import products from '../data/product.json'
import ProductCard from "../card/ProductCard"
import BlogCard from "../card/BlogCard"
import testimoni from '../data/testimoni.json'
import TestimoniCard from "../card/TestimoniCard"
import ContactForm from "../components/ContactForm";
import { FaInstagram, FaWhatsapp, FaFacebook } from "react-icons/fa";
import type { Blog } from '../types/blog'
import { Link } from "react-router-dom"



const Home = () => {
    const [blogs, setBlogs] = useState<Blog[]>([])

    useEffect(() => {
      fetch("http://localhost:3001/articles")
      .then(res => res.json())
      .then(data => setBlogs(data))
      .catch(err => console.error(err))
    }, [])

   const featured = blogs?.[0] || null
   const others = blogs?.slice(1, 4) || []

  return (
    <section>

        <section id="hero" className="relative h-screen w-full bg-cover bg-center" style={{backgroundImage: "url('/Rush.jpg')"}}>
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 h-full flex items-center">
            <div className="mx-auto max-w-7xl w-full px-4">
                <h1 className="text-white font-bold text-3xl md:text-4xl lg:text-5xl mb-5">Rasakan Ketenangan<span className="block">Berkendara dengan Kami</span></h1>
                <p className="text-sm max-w-xl text-slate-200 mb-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut rem perferendis eveniet iure, quos at quam totam dicta impedit repudiandae perspiciatis vitae nobis facere aperiam quae! Excepturi omnis consectetur consequatur.</p>
                <div className=" flex gap-5">
                    <button className="border py-2 px-4 rounded-lg text-white">Tentang Kami</button>
                    <button className="bg-white rounded-lg py-2 px-4 font-semibold">Unit Rental ➜</button>
                </div>
            </div>
          </div>
        </section>

        <section className="py-10">
            <div className=" max-w-7xl mx-auto px-4">
                <div className="flex flex-wrap justify-between items-center gap-3">
                        <img src="/payment1.png" alt="" className="w-18 md:w-20 lg:w-22" />
                        <img src="/payment2.png" alt="" className="w-18 md:w-20 lg:w-22"  />
                        <img src="/payment3.png" alt="" className="w-18 md:w-20 lg:w-22"  />
                        <img src="/payment4.png" alt="" className="w-18 md:w-20 lg:w-22"  />
                        <img src="/payment5.svg" alt="" className="w-18 md:w-20 lg:w-22"  />
                        <img src="/payment6.svg" alt="" className="w-18 md:w-20 lg:w-22"  />
                        <img src="/payment7.png" alt="" className="w-18 md:w-20 lg:w-22"  />
                </div>
            </div>
        </section>

        <section id="tentang" className="py-16 mb-10">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center ">
                    <div className="relative mb-10 md:mb-0">
                        <img src="/about1.webp" alt="" className="w-70 h-95 object-cover rounded-2xl" />
                        <img src="/karya2.png" alt="" className="w-[320px] h-60 object-cover absolute -bottom-10 left-3 md:left-20 shadow-lg rounded-2xl"/>
                    </div>
                    <div className="">
                        <h3 className="text-blue-600 text-sm mb-2"><span className="text-xs">───</span> About Us</h3>
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">Solusi Rental Mobil Untuk Perjalanan Anda</h2>
                        <p className="text-sm text-slate-700 mb-3">Karya Abadi adalah penyedia jasa rental mobil yang berpengalaman dalam melayani kebutuhan transportasi pribadi, bisnis, hingga perjalanan wisata. Kami menghadirkan armada yang terawat, nyaman, dan siap menemani setiap perjalanan Anda. Didukung oleh tim yang responsif dan sistem pemesanan yang mudah, Karya Abadi siap menjadi mitra perjalanan Anda kapan pun dan di mana pun.</p>
                        <p className="text-sm text-slate-700 mb-5"> Dengan pilihan kendaraan yang beragam, layanan profesional, serta harga yangkompetitif, Karya Abadi berkomitmen memberikan pengalaman berkendara yang aman,nyaman, dan tepat waktu bagi setiap pelanggan.</p>
                        <div>
                            <button className="bg-blue-900 text-white rounded-lg font-semibold py-2 px-6">Selengkapnya</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="py-10">
            <div className="max-w-6xl mx-auto px-4">
                
              <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
                <div className="" >
                    <h3 className="text-2xl xl:text-4xl font-bold mb-4 max-w-m">Layanan Rental Mobil Iconic di Bandung Sejak 2014</h3>
                    <p className="text-sm text-slate-800 mb-2">Karya Abadi telah melayani kebutuhan transportasi di Bandung sejak tahun 2014 dengan komitmen menghadirkan armada berkualitas, aman, dan nyaman untuk berbagai keperluan perjalanan.</p>
                    <p className="text-sm text-slate-800 mb-5">Kami dipercaya oleh pelanggan individu maupun perusahaan berkat pelayananprofesional, proses pemesanan yang mudah, serta dukungan tim yang responsifsetiap saat.</p>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2"><HiCheckCircle className="text-blue-600 text-lg"></HiCheckCircle><span>Mobil Terawat</span></li>
                            <li className="flex items-center gap-2"><HiCheckCircle className="text-blue-600 text-lg"></HiCheckCircle><span>Driver Profesional</span></li>
                            <li className="flex items-center gap-2"><HiCheckCircle className="text-blue-600 text-lg"></HiCheckCircle><span>Layanan 24 Jam</span></li>
                        </ul>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2"><HiCheckCircle className="text-blue-600 text-lg"></HiCheckCircle><span>Harga Kompetitif</span></li>
                            <li className="flex items-center gap-2"><HiCheckCircle className="text-blue-600 text-lg"></HiCheckCircle><span>Asuransi lengkap</span></li>
                            <li className="flex items-center gap-2"><HiCheckCircle className="text-blue-600 text-lg"></HiCheckCircle><span>Proses Cepat</span></li>
                        </ul>
                    </div>
                    <button className="py-2 px-6 bg-blue-900 text-white font-semibold rounded-lg">Hubungi Admin</button>
                </div>
             <div className="flex justify-center lg:justify-end">
                <img src="/about2.jpg" alt="Mobil Rental Karya Abadi" className="w-full rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)]"/>
                </div>
              </div>
            </div>
        </section>

        <section className="py-10">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between mb-7">
                    <h3 className="text-3xl font-bold">Populer</h3>
                    <Link to="/armada">
                      <h3 className="underline text-sm underline-offset-2">Selengkapnya</h3>
                    </Link>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 ">
                    {products.slice(0,4).map((product) => (
                        <ProductCard key={product.id} product={product}/>
                    ))}
                </div>
            </div>
        </section>
        <section className="py-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between mb-7">
                    <h3 className="text-3xl font-bold">Terbaru</h3>
                     <Link to="/armada">
                      <h3 className="underline text-sm underline-offset-2">Selengkapnya</h3>
                    </Link>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 ">
                    {products.slice(3, 7).map((product) => (
                        <ProductCard key={product.id} product={product}/>
                    ))}
                </div>
            </div>
        </section>

        <section className="py-8 mb-10">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between mb-7">
                    <h3 className="text-3xl font-bold">Rekomendasi</h3>
                     <Link to="/armada">
                      <h3 className="underline text-sm underline-offset-2">Selengkapnya</h3>
                    </Link>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-14">
                    {products.slice(0,8).map((product) => (
                        <ProductCard key={product.id} product={product}/>
                    ))}
                </div>
                <div className="text-center">
                    <Link to="/armada">
                       <button className="py-2 px-6 bg-blue-800 text-white font-semibold rounded-lg">Lihat Semua</button>
                    </Link>
                </div>
            </div>
        </section>

        <section className="py-10">
            <div className="max-w-6xl mx-auto px-4">
                <div>
                    <div className="flex flex-wrap justify-between mb-5">
                      <h1 className="text-2xl md:text-3xl mx-auto md:mx-0 text-center md:text-start lg:text-4xl font-bold mb-3">Apa Kata Mereka</h1>
                      <p className=" max-w-lg  mb-10 text-center md:text-right text-slate-900 text-xs lg:text-md">Kepuasan pelanggan adalah prioritas kami. Berikut pengalaman mereka yang telah menggunakan layanan Kurnia Rental Mobil</p>
                    </div>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimoni.map((item) => (
                        <TestimoniCard key={item.id} nama={item.nama} service={item.service} coment={item.coment} rating={item.rating} gambar={item.gambar} />
                    ))}
                   </div>
                </div>
            </div>
        </section>

       <section id="blog" className="py-10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="hidden text-2xl md:text-3xl lg:text-4xl font-bold mb-8">
            Blog Terbaru
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start justify-between">
            <div>
              {featured && (
                <BlogCard blog={featured} variant="featured" />
              )}
            </div>

            <div className="flex flex-col gap-6">
              {others.map((blog) => (
                <div key={blog.id}>
                  <BlogCard blog={blog} variant="small" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


        <section id="contact" className="py-10 pb-20">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10 items-center">
                    <div>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6">Hubungi Tim Kurnia Rental</h1>
                        <p className=" mb-2 text-sm text-slate-900">Kurnia Rental Mobil siap membantu kebutuhan transportasi Anda dengan layanan yang aman, nyaman, dan terpercaya. Kami menyediakan berbagai pilihan mobil untuk keperluan harian, perjalanan bisnis, hingga liburan keluarga.</p>
                        <p className="text-sm text-slate-900 mb-5">Dengan armada yang selalu terawat dan proses pemesanan yang mudah, kami berkomitmen memberikan pengalaman rental mobil terbaik. Tim kami siap memberikan solusi sesuai kebutuhan perjalanan Anda.</p>
                         <ul className="space-y-2 ml-5 mb-5">
                            <li className="flex items-center gap-3  text-sm font-medium text-slate-900"><HiCheckCircle className="text-xl text-blue-800"></HiCheckCircle>Pelayanan cepat dan responsif melalui WhatsApp</li>
                            <li className="flex items-center gap-3  text-sm font-medium text-slate-900 "><HiCheckCircle className="text-xl text-blue-800"></HiCheckCircle>Armada mobil lengkap, bersih, dan siap pakai</li>
                            <li className="flex items-center gap-3  text-sm font-medium text-slate-900"><HiCheckCircle className="text-xl text-blue-800"></HiCheckCircle>Harga transparan tanpa biaya tersembunyi</li>
                        </ul>
                        <p className="text-sm text-slate-900 mb-3">Hubungi kami melalui media sosial resmi atau WhatsApp untuk mendapatkan informasi harga, ketersediaan mobil, serta promo terbaru dari Kurnia Rental Mobil.</p>
                         <ul className="space-y-2 ml-5 mb-5">
                            <li className="flex items-center gap-3 text-sm font-medium hover:text-blue-700 transition text-slate-800"> <FaInstagram className="text-xl text-pink-600" /><a href="https://instagram.com/kurniarental" target="_blank">@kurniarental</a></li>
                            <li className="flex items-center gap-3 text-sm font-medium hover:text-blue-700 transition text-slate-800"> <FaWhatsapp className="text-xl text-green-600" /><a href="https://wa.me/6281234567890" target="_blank">+62 123-456-7890</a></li>
                            <li className="flex items-center gap-3 text-sm font-medium hover:text-blue-700 transition text-slate-800"><FaFacebook className="text-xl text-blue-700" /> <a href="https://facebook.com/kurniarentalmobil" target="_blank">Kurnia Rental Mobil</a></li>
                        </ul>
                         <p className="text-sm text-slate-900 mb-3">Percayakan perjalanan Anda bersama Kurnia Rental Mobil. Kami siap menjadi partner transportasi terbaik untuk setiap kebutuhan Anda.</p>
                    </div>
                    <div className="">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>

    </section>
  )
}

export default Home