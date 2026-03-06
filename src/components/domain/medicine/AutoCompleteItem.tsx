import { AutoCompleteMedicine } from "@/types/medicine";

type Props = {
    medicine: AutoCompleteMedicine;
    onSelect: (value: string) => void;
}

export default function AutoCompleteItem({ medicine, onSelect }: Props) {
    return (
        <button
            type="button"
            onClick={() => onSelect(medicine.name)}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
        >
            {medicine.name}
        </button>
    );
}
