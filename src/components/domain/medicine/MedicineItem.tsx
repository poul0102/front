import { Medicine } from "@/types/medicine";
import AddMedicineButton from "./AddMedicineButton";

type Props = {
    medicine: Medicine;
    onClick: (id: number) => void;
    onAdd: (medicine: Medicine) => void;
}

export default function MedicineItem({ medicine, onClick, onAdd }: Props) {
    return (
        <div className="p-4 bg-white border border-gray-200 rounded-xl hover:shadow flex justify-between items-center">
            <div
                className="cursor-pointer min-w-0"
                onClick={() => onClick(medicine.id)}
            >
                <p className="font-medium text-gray-900 truncate">{medicine.name}</p>
                <p className="text-sm text-gray-500 mt-1 truncate">{medicine.company}</p>
            </div>

            <AddMedicineButton
                onClick={(e) => {
                    e.stopPropagation();
                    onAdd(medicine);
                }}
            />
        </div>
    );
}
