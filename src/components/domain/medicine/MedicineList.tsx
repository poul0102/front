import MedicineItem from "../../common/medicine/MedicineItem";
import { useMedicineList } from "@/hooks/useMedicineList";
import LoadMoreTrigger from "../../common/medicine/LoadMoreTrigger";
import { useCallback, useState } from "react";
import MedicineDetail from "./MedicineDetail";
import { Medicine } from "@/types/medicine";
import MedicineFormModal from "@/components/common/medicine/MedicineFormModal";
import AddMedicineButton from "./AddMedicineButton";
import { useAddDrawerMedicine } from "@/hooks/useAddDrawerMedicine";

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

    const { mutate: addMedicine } = useAddDrawerMedicine();
    const handleConfirm = useCallback((data: {
        expirationDate: string;
        quantity: number;
    }) => {
        if (!selectedMedicine) return;

        addMedicine({
            itemSeq: selectedMedicine.seq,
            expirationDate: data.expirationDate,
            quantity: data.quantity,
        });

        handleModalClose();
    }, [selectedMedicine, handleModalClose, addMedicine]);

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
                    name={medicine.name}
                    subText={medicine.company}
                    onClick={() => handleItemClick(medicine.id)}
                    rightSlot={
                        <AddMedicineButton
                            onClick={(e) => {
                                e.stopPropagation();
                                handleAddClick(medicine);
                            }}
                        />
                    }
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
                <MedicineFormModal
                    mode="add"
                    isOpen={isModalOpen}
                    medicine={selectedMedicine}
                    onClose={handleModalClose}
                    onConfirm={handleConfirm}
                />
            )}
        </div>
    );
}
