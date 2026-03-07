import AutoCompleteItem from "./AutoCompleteItem";
import { useMedicineAutoComplete } from "@/hooks/useMedicineAutoComplete";

type Props = {
    keyword: string;
    onSelect: (value: string) => void;
};

export default function AutoCompleteList({ keyword, onSelect }: Props) {

    const { data, isLoading } = useMedicineAutoComplete(keyword);

    if (!keyword) return null;

    return (
        <div className="absolute top-16 w-full bg-white border border-gray-200 rounded-2xl py-2 shadow-md z-10">
            {isLoading && (
                <div className="px-4 py-2 text-sm text-gray-400">
                    검색 중...
                </div>
            )}

            {data && data.length > 0 ? (
                data.map((medicine, index) => (
                    <AutoCompleteItem
                        key={`${medicine.name}-${index}`}
                        medicine={medicine}
                        onSelect={onSelect}
                    />
                ))
            ) : (
                <div className="px-4 py-2 text-sm text-gray-400">
                    검색 결과가 없습니다.
                </div>
            )}
        </div>
    );
}
