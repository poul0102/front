import { Medicine } from "@/types/medicine";

type Props = {
    medicine: Medicine;
}

export default function MedicineItem({ medicine }: Props) {
    return (
        <div className="p-4 bg-white border border-gray-200 rounded-xl">
            <p className="font-medium text-gray-900">{medicine.name}</p>
            <p className="text-sm text-gray-500 mt-1">{medicine.company}</p>
        </div>
    )
}

