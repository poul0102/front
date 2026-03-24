import MedicineItem from "@/components/common/medicine/MedicineItem";
import { useMedicineList } from "@/hooks/useMedicineList";
import { Medicine } from "@/types/medicine";
import { useCallback, useState } from "react";
import LoadMoreTrigger from "@/components/common/medicine/LoadMoreTrigger";
import MedicineDetail from "../medicine/MedicineDetail";
import MedicineActionMenu from "./MedicineActionMenu";
import MedicineFormModal from "@/components/common/medicine/MedicineFormModal";
import DeleteMedicineModal from "./DeleteMedicineModal";

type Props = {
    keyword?: string;
}

export default function DrawerMedicineList({ keyword }: Props) {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const handleItemClick = useCallback((id: number) => {
        setSelectedId(id);
    }, []);

    const handleDetailClose = useCallback(() => {
        setSelectedId(null);
    }, []);

    const handleEditClick = useCallback((medicine: Medicine) => {
        setSelectedMedicine(medicine);
        setIsEditModalOpen(true);
    }, []);

    const handleEditClose = useCallback(() => {
        setIsEditModalOpen(false);
        setSelectedMedicine(null);
    }, []);

    const handleEditConfirm = useCallback((data: {
        expirationDate: string;
        quantity: number;
    }) => {
        if (!selectedMedicine) return;

        const payload = {
            medicineId: selectedMedicine.id,
            name: selectedMedicine.name,
            ...data,
        };

        // TODO: API 호출 위치 (수정)
        console.log("수정 데이터:", payload);

        handleEditClose();
    }, [selectedMedicine, handleEditClose]);

    const handleDeleteClick = useCallback((medicine: Medicine) => {
        setSelectedMedicine(medicine);
        setIsDeleteModalOpen(true);
    }, []);

    const handleDeleteClose = useCallback(() => {
        setIsDeleteModalOpen(false);
        setSelectedMedicine(null);
    }, []);

    const handleDeleteConfirm = useCallback(() => {
        if (!selectedMedicine) return;

        // TODO: API 호출 위치 (삭제)
        console.log("삭제할 약품 ID:", selectedMedicine.id);

        handleDeleteClose();
    }, [selectedMedicine, handleDeleteClose]);

    // TODO: 서랍용 hook(useDrawerList)으로 변경 필요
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
                    subText={medicine.company}  // TODO: 유통기한으로 변경
                    onClick={() => handleItemClick(medicine.id)}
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

            {selectedId !== null && (
                <MedicineDetail
                    medicineId={selectedId}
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
