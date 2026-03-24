import { Plus } from "lucide-react";

type Props = {
    onClick: (e: React.MouseEvent) => void;
}

export default function AddMedicineButton({ onClick }: Props) {
    return (
        <button
            onClick={onClick}
            aria-label="약품 추가"
            title="약품 서랍에 추가"
            className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full border border-gray-200 hover:bg-gray-100 transition"
        >
            <Plus className="w-5 h-5 text-gray-700" />
        </button>
    );
}
