import { FaCog } from "react-icons/fa"
import { FaUser } from "react-icons/fa"

type Product = {
    id: number,
    nama: string,
    keterangan: string,
    type: string,
    kapasitas: string,
    harga: number,
    gambar: string
}

type Props = {
    product: Product
}


export default function ProductCard({product} : Props) {
  return(
    <a href="#contact" className="rounded-lg shadow-xl p-4">
        <h3 className="mt-2 text-xl mb-1 font-bold">{product.nama}</h3>
        <p className="text-xs ml-1 font-medium text-gray-600 mb-5">{product.keterangan}</p>
        <img src={product.gambar} alt={product.nama} className="w-full md:h-40 h-56 object-cover rounded mb-3" />
      <div className="flex items-center justify-between text-xs text-slate-800 mb-6">
        <p className="flex items-center gap-1"><FaCog className="text-gray-300 text-lg"></FaCog>{product.type}</p>
        <p className="flex items-center gap-1"><FaUser className="text-gray-300 text-lg"></FaUser>{product.kapasitas}</p>
      </div>
      <div className="flex items-center justify-between">
        <p className="mt-2 font-bold">Rp {product.harga.toLocaleString()} <span className="text-xs font-normal">/Hari</span></p>
        <button className="py-2 px-4 bg-blue-900 text-xs font-semibold text-white rounded-md">Sewa</button>
      </div>
    </a>
  )
}