import { Pencil } from "lucide-react";

type Props = {
    onClick: (e: React.MouseEvent) => void;
}

export default function EditMedicineButton({ onClick }: Props) {
    return (
        <button
            onClick={onClick}
            aria-label="약품 수정"
            title="약품 정보 수정"
            className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full border border-gray-200 hover:bg-gray-100 transition"
        >
            <Pencil className="w-4 h-4 text-gray-700" />
        </button>
    );
}