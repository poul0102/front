import { useMedicineDetail } from "@/hooks/useMedicineDetail";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

type Props = {
    medicineId: number;
    onClose: () => void;
};

export default function MedicineDetail({ medicineId, onClose }: Props) {
    const { data, isLoading, isError } = useMedicineDetail(medicineId);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                onClose();
            }
        }
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEsc);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEsc);
        };
    }, [onClose]);

    if (isLoading) return <div>로딩 중...</div>;
    if (isError || !data) return <div>약품 정보를 가져오지 못했습니다.</div>;

    const info = data.information;

    return (
        <div className="fixed inset-0 bg-black/30 flex justify-center items-start pt-20 px-4 z-50">
            <div
                ref={modalRef}
                className="bg-white rounded-2xl p-6 w-full sm:max-w-md md:max-w-lg lg:max-w-xl shadow-lg relative max-h-[80vh] overflow-y-auto"
                role="dialog"
                aria-modal="true"
            >
                {isLoading ? (
                    <div>로딩 중...</div>
                ) : isError || !data ? (
                    <div>약품 정보를 가져오지 못했습니다.</div>
                ) : (
                    <>
                        <button
                            className="absolute top-4 right-4 text-gray-400"
                            onClick={onClose}
                            aria-label="모달 닫기"
                        >
                            <X size={20} />
                        </button>

                        <>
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
                        </>
                    </>
                )}
            </div>
        </div>
    )
}