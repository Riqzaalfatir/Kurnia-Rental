type Props = {
    selected: string | null;
    onChange: (v: string | null) => void
}

const TypeFilter = ({selected, onChange}: Props) => {
    return(
        <div className="mb-4">
            <p className="font-semibold mb-2">Type</p>
            <select className="w-full border p-2 rounded" value={selected || ""} onChange={(e) => onChange(e.target.value || null)}>
                <option value="">Semua</option>
                <option value="Manual">Manual</option>
                <option value="Matic">Matic</option>
            </select>
        </div>
    )
}

export default TypeFilter