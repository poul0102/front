import MedicineItem from "./MedicineItem";
import { useMedicineList } from "@/hooks/useMedicineList";
import LoadMoreTrigger from "./LoadMoreTrigger";
import { useCallback, useState } from "react";
import MedicineDetail from "./MedicineDetail";

type Props = {
    keyword?: string;
};

export default function MedicineList({ keyword }: Props) {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const handleItemClick = useCallback((id : number) => {
        setSelectedId(id);
    }, []);

    const handleDetailClose = useCallback(() => {
        setSelectedId(null);
    }, []);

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
        </div>
    );
}
