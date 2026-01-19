import Rating from "../components/Rating"

type TestimoniProps = {
    nama: string,
    service: string,
    coment: string,
    rating: number,
    gambar: string
}

const TestimoniCard = ({
    nama,
    service,
    coment,
    rating,
    gambar
}: TestimoniProps) => {
    return(
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <Rating value={rating}></Rating>
            <p className="text-gray-600 text-sm mt-4"> “{coment}”</p>
            <div className="mt-4 flex items-center gap-4">
                <img src={gambar} alt="" className="w-10 h-10 rounded-full" />
                <div>
                 <h4 className="font-semibold text-sm">{nama}</h4>
                 <span className="text-xs text-gray-500">{service}</span>
                </div>
            </div>
        </div>
    )
}

export default TestimoniCard