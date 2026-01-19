type Props = {
    min: number;
    max: number;
    onChange: (min: number, max: number) => void;
};

const PriceFilter = ({min, max, onChange}: Props) =>{
    return(
        <div className="mb-4">
            <p className="font-semibold mb-2">Harga: Rp{min.toLocaleString()} - Rp {max.toLocaleString()}</p>
            <input type="range"
               min={475000}
               max={1750000}
               step={50000}
               value={min}
               onChange={(e) => onChange(Number(e.target.value), max)}
               className="w-full accent-blue-600 mb-2"
             />
             <input type="range" 
                min={475000}
                max={1750000}
                step={50000}
                value={max}
                onChange={(e) => onChange(min, Number(e.target.value))}
                className="w-full accent-blue-600"
             />
        </div>

    )
}

export default PriceFilter