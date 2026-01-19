type Props = {
    selected: string | null;
    onChange: (v: string | null) => void
}

const CapacityFilter = ({ selected, onChange }: Props) => {
    return(
        <div className="mb-4">
            <p className="font-semibold mb-2">Kapasitas</p>
            <select className="w-full border p-2 rounded" value={selected || ""} onChange={(e) => onChange(e.target.value || null)}>
                <option value="">Semua</option>
                <option value="4 Orang">4 Orang</option>
                <option value="7 Orang">7 Orang</option>
                <option value="8 Orang">8 Orang</option>
            </select>
        </div>
    )
}



export default CapacityFilter