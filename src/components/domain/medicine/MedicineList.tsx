import MedicineItem from "./MedicineItem";
import { useMedicineList } from "@/hooks/useMedicineList";
import LoadMoreTrigger from "./LoadMoreTrigger";
import { useCallback, useState } from "react";
import MedicineDetail from "./MedicineDetail";
import { Medicine } from "@/types/medicine";
import AddMedicineModal from "./AddMedicineModal";

type Props = {
    keyword?: string;
};

export default function MedicineList({ keyword }: Props) {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleItemClick = useCallback((id: number) => {
        setSelectedId(id);
    }, []);

    const handleDetailClose = useCallback(() => {
        setSelectedId(null);
    }, []);

    const handleAddClick = useCallback((medicine: Medicine) => {
        setSelectedMedicine(medicine);
        setIsModalOpen(true);
    }, []);

    const handleModalClose = useCallback(() => {
        setIsModalOpen(false);
        setSelectedMedicine(null);
    }, []);

    const handleConfirm = useCallback((data: {
        expirationDate: string;
        quantity: number;
    }) => {
        if (!selectedMedicine) return;

        const payload = {
            medicineId: selectedMedicine.id,
            name: selectedMedicine.name,
            ...data,
        };

        // TODO: API 호출 위치
        console.log("저장 데이터:", payload);

        handleModalClose();
    }, [selectedMedicine, handleModalClose]);

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useMedicineList(keyword);

    const medicines = data?.pages.flatMap((page) => page.content) ?? [];

    return (
        <div className="mt-4 flex flex-col gap-3">

            {medicines.map((medicine) => (
                <MedicineItem
                    key={medicine.id}
                    medicine={medicine}
                    onClick={handleItemClick}
                    onAdd={handleAddClick}
                />
            ))}

            <LoadMoreTrigger
                fetchNextPage={fetchNextPage}
                hasNextPage={hasNextPage}
            />

            {isFetchingNextPage && (
                <p className="text-center py-4 text-gray-400">
                    불러오는 중...
                </p>
            )}

            {selectedId !== null && (
                <MedicineDetail
                    medicineId={selectedId}
                    onClose={handleDetailClose}
                />
            )}

            {isModalOpen && selectedMedicine && (
                <AddMedicineModal
                    isOpen={isModalOpen}
                    onClose={handleModalClose}
                    onConfirm={handleConfirm}
                />
            )}
        </div>
    );
}
