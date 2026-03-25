import ModalLayout from "@/components/common/ModalLayout";
import { DrawerMedicine } from "@/types/drawer";

type Props = {
    isOpen: boolean;
    medicine: DrawerMedicine | null;
    onClose: () => void;
    onConfirm: () => void;
}

export default function DeleteMedicineModal({ isOpen, medicine, onClose, onConfirm }: Props) {
    if (!isOpen || !medicine) return null;

    return (
        <ModalLayout onClose={onClose}>
            <h2 className="text-lg font-semibold mb-4">
                약품 삭제
            </h2>

            <p className="mb-6 word-break keep-all">
                <span className="font-medium">{medicine.name}</span>을(를) 서랍에서 정말 삭제하시겠습니까?
            </p>

            <div className="flex gap-2">
                <button
                    onClick={onClose}
                    className="flex-1 py-2 rounded-lg border"
                >
                    취소
                </button>
                <button
                    onClick={onConfirm}
                    className="flex-1 py-2 rounded-lg text-white bg-red-500"
                >
                    삭제
                </button>
            </div>
        </ModalLayout>
    );
}
