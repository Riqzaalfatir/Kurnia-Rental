import { useState } from "react";
import cars from '../data/product.json'
import TypeFilter from "../filters/TypeFilter";
import CapacityFilter from "../filters/CapacityFilter";
import PriceFilter from "../filters/PriceFilter";
import ProductCard from "../card/ProductCard";
import ContactForm from "../components/ContactForm";
import { FaInstagram, FaWhatsapp, FaFacebook } from "react-icons/fa";
import { HiCheckCircle } from "react-icons/hi"

type Car = {
    id: number;
    nama: string;
    keterangan: string;
    type: string;
    kapasitas: string;
    harga: number;
    gambar: string;
};

const carData: Car[] = cars as Car[];

export default function Armada() {
    const [selectedType, setSelectedType] = useState<string | null>(null);
    const [selectedCapacity, setSelectedCapacity] = useState<string | null>(null);

    const prices = carData.map(c => c.harga);
    const [minPrice, setMinPrice] = useState(Math.min(...prices));
    const [maxPrice, setMaxPrice] = useState(Math.max(...prices));

    const filteredCars = carData.filter(car => {
        return(
            (!selectedType || car.type === selectedType) &&
            (!selectedCapacity || car.kapasitas === selectedCapacity) &&
            car.harga >= minPrice &&
            car.harga <= maxPrice
        );
    });

    return(
    <div>
        <div className="container mx-auto py-20 grid grid-cols-12 gap-6">
      {/* FILTER */}
      <aside className="col-span-12 lg:col-span-3 bg-white p-4 rounded-lg shadow h-fit">
        <h2 className="font-bold text-lg mb-4">Filter Armada</h2>

        <PriceFilter
          min={minPrice}
          max={maxPrice}
          onChange={(min, max) => {
            setMinPrice(min);
            setMaxPrice(max);
          }}
        />

        <TypeFilter
          selected={selectedType}
          onChange={setSelectedType}
        />

        <CapacityFilter
          selected={selectedCapacity}
          onChange={setSelectedCapacity}
        />
      </aside>

      {/* LIST ARMADA */}
      <section className="col-span-12 lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCars.map(car => (
          <ProductCard key={car.id} product={car} />
        ))}
      </section>

    </div>

     <div id="contact" className="py-10 pb-20">
                <div  className="max-w-7xl mx-auto px-4">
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
            </div>
  </div>
    );
}