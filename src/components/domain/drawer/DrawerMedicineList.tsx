import MedicineItem from "@/components/common/medicine/MedicineItem";
import { useCallback, useState } from "react";
import LoadMoreTrigger from "@/components/common/medicine/LoadMoreTrigger";
import MedicineActionMenu from "./MedicineActionMenu";
import MedicineFormModal from "@/components/common/medicine/MedicineFormModal";
import DeleteMedicineModal from "./DeleteMedicineModal";
import { DrawerMedicine } from "@/types/drawer";
import { useUpdateDrawerMedicine } from "@/hooks/useUpdateDrawerMedicine";
import { useDeleteDrawerMedicine } from "@/hooks/useDeleteDrawerMedicine";
import { useDrawerMedicineList } from "@/hooks/useDrawerMedicineList";
import MedicineDetailByItemSeq from "./MedicineDetailByItemSeq";

type Props = {
    keyword?: string;
}

export default function DrawerMedicineList({ keyword }: Props) {
    const [selectedSeq, setSelectedSeq] = useState<string | null>(null);
    const [selectedMedicine, setSelectedMedicine] = useState<DrawerMedicine | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const handleItemClick = useCallback((seq: string) => {
        setSelectedSeq(seq);
    }, []);

    const handleDetailClose = useCallback(() => {
        setSelectedSeq(null);
    }, []);

    const handleEditClick = useCallback((medicine: DrawerMedicine) => {
        setSelectedMedicine(medicine);
        setIsEditModalOpen(true);
    }, []);

    const handleEditClose = useCallback(() => {
        setIsEditModalOpen(false);
        setSelectedMedicine(null);
    }, []);

    const { mutate: updateMedicine } = useUpdateDrawerMedicine();
    const handleEditConfirm = useCallback((data: {
        expirationDate: string;
        quantity: number;
    }) => {
        if (!selectedMedicine) return;

        updateMedicine({
            id: selectedMedicine.id,
            data,
        });

        handleEditClose();
    }, [selectedMedicine, handleEditClose, updateMedicine]);

    const handleDeleteClick = useCallback((medicine: DrawerMedicine) => {
        setSelectedMedicine(medicine);
        setIsDeleteModalOpen(true);
    }, []);

    const handleDeleteClose = useCallback(() => {
        setIsDeleteModalOpen(false);
        setSelectedMedicine(null);
    }, []);

    const { mutate: deleteMedicine } = useDeleteDrawerMedicine();
    const handleDeleteConfirm = useCallback(() => {
        if (!selectedMedicine) return;

        deleteMedicine(selectedMedicine.id);

        handleDeleteClose();
    }, [selectedMedicine, handleDeleteClose, deleteMedicine]);

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useDrawerMedicineList(keyword);

    const medicines = data?.pages.flatMap((page) => page.content) ?? [];

    return (
        <div className="mt-4 flex flex-col gap-3">

            {medicines.map((medicine) => (
                <MedicineItem
                    key={medicine.id}
                    name={medicine.name}
                    subText={`유통기한: ${medicine.expirationDate ? medicine.expirationDate.split('T')[0] : '정보 없음'} / 수량: ${medicine.quantity}개`}
                    onClick={() => handleItemClick(medicine.seq)}
                    rightSlot={
                        <MedicineActionMenu
                            onEdit={(e) => {
                                e.stopPropagation();
                                handleEditClick(medicine);
                            }}
                            onDelete={(e) => {
                                e.stopPropagation();
                                handleDeleteClick(medicine);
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

            {selectedSeq !== null && (
                <MedicineDetailByItemSeq
                    itemSeq={selectedSeq}
                    onClose={handleDetailClose}
                />
            )}

            {isEditModalOpen && selectedMedicine && (
                <MedicineFormModal
                    mode="edit"
                    isOpen={isEditModalOpen}
                    medicine={selectedMedicine}
                    onClose={handleEditClose}
                    onConfirm={handleEditConfirm}
                />
            )}

            {isDeleteModalOpen && selectedMedicine && (
                <DeleteMedicineModal
                    isOpen={isDeleteModalOpen}
                    medicine={selectedMedicine}
                    onClose={handleDeleteClose}
                    onConfirm={handleDeleteConfirm}
                />
            )}
        </div>
    )
}
