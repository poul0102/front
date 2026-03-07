import MedicineItem from "./MedicineItem";
import { useMedicineList } from "@/hooks/useMedicineList";
import LoadMoreTrigger from "./LoadMoreTrigger";

type Props = {
    keyword?: string;
};

export default function MedicineList({ keyword }: Props) {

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
        </div>
    );
}
