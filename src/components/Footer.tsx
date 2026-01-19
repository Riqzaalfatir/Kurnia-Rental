import { FaInstagram, FaWhatsapp, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-gray-200  w-full shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-wrap justify-between">
                <div>
                    <h1 className="text-2xl font-bold mb-5">KURNIARENTAL</h1>
                    <p className="max-w-xl text-xs text-slate-800 mb-3">Kurnia Rental Mobil menyediakan layanan sewa mobil terpercaya dengan armada lengkap, bersih, dan terawat. Cocok untuk perjalanan bisnis, liburan, maupun kebutuhan harian Anda.</p>
                    <div className="flex gap-3 text-xl mb-5 md:mb-0 ">
                        <FaWhatsapp></FaWhatsapp>
                        <FaInstagram></FaInstagram>
                        <FaFacebook></FaFacebook>
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-12">
                    <div>
                        <h2 className="text-md font-bold mb-2">Layanan</h2>
                        <div className="flex flex-col gap-1 text-xs font-semibold items-start text-slate-800">
                            <p>Rental Mobil Harian</p>
                            <p>Rental Mobil Bulanan</p>
                            <p>Lepas Kunci</p>
                            <p>Dengan Driver</p>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-md font-bold mb-2">Product</h2>
                        <div className="flex flex-col gap-1 text-xs font-semibold items-start text-slate-800">
                            <p>Tentang Kami</p>
                            <p>Armada</p>
                            <p>Testimoni</p>
                            <p>Kontak</p>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-md font-bold mb-2">Bantuan</h2>
                        <div className="flex flex-col gap-1 text-xs font-semibold items-start text-slate-800">
                            <p>Cara Booking</p>
                            <p>Syarat & Ketentuan</p>
                            <p>Kebijakan Privasi</p>
                            <p>FAQ</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-400 w-full mt-8 mb-3"></div>
            <div className="flex flex-wrap items-center justify-between text-xs font-semibold text-slate-500">
                <div>
                    <p><span>©</span> Copyright Kurnia 2026</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <p>Privacy Policy</p>
                    <p>Terms of Service</p>
                    <p>Cookie Setting</p>
                </div>
            </div>
        </div>
    </footer>
  )
} 

export default Footer