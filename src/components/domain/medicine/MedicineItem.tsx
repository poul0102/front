type Medicine = {
    id: number
    name: string
    company: string
}

export default function MedicineItem({ medicine }: {medicine: Medicine}) {
    return (
        <div className="p-4 bg-white border border-gray-200 rounded-xl">
            <p className="font-medium text-gray-900">{medicine.name}</p>
            <p className="text-sm text-gray-500 mt-1">{medicine.company}</p>
        </div>
    )
}

