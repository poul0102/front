import ModalLayout from "@/components/common/ModalLayout";
import { useMedicineDetailByItemSeq } from "@/hooks/useMedicineDetail";
import { X } from "lucide-react";

type Props = {
    itemSeq: string;
    onClose: () => void;
};

export default function MedicineDetailByItemSeq({ itemSeq, onClose }: Props) {
    const { data, isLoading, isError } = useMedicineDetailByItemSeq(itemSeq);

    if (isLoading) return <div>로딩 중...</div>;
    if (isError || !data) return <div>약품 정보를 가져오지 못했습니다.</div>;

    const info = data.information;

    return (
        <ModalLayout onClose={onClose}>
            <button
                className="absolute top-4 right-4 text-gray-400"
                onClick={onClose}
                aria-label="모달 닫기"
            >
                <X size={20} />
            </button>

            <h2 className="text-xl font-bold">{data.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{data.company}</p>

            <div className="space-y-2 text-sm">
                {info.efcyQesitm && <p><strong>효능:</strong> {info.efcyQesitm}</p>}
                {info.useMethodQesitm && <p><strong>사용법:</strong> {info.useMethodQesitm}</p>}
                {info.atpnWarnQesitm && <p><strong>주의사항/경고:</strong> {info.atpnWarnQesitm}</p>}
                {info.atpnQesitm && <p><strong>주의사항:</strong> {info.atpnQesitm}</p>}
                {info.intrcQesitm && <p><strong>상호작용:</strong> {info.intrcQesitm}</p>}
                {info.seQesitm && <p><strong>부작용:</strong> {info.seQesitm}</p>}
                {info.depositMethodQesitm && <p><strong>보관법:</strong> {info.depositMethodQesitm}</p>}
            </div>
        </ModalLayout>
    );
}
