import { useMemo } from "react";
import AutoCompleteItem from "./AutoCompleteItem";

type Props = {
    keyword: string;
    onSelect: (value: string) => void;
};

const medicines = [
    { id: 1, name: "타이레놀" },
    { id: 2, name: "판콜" },
    { id: 3, name: "게보린" },
    { id: 4, name: "아스피린" },
    { id: 5, name: "이지엔6" },
    { id: 6, name: "게보린2" },
];

export default function AutoCompleteList({ keyword, onSelect }: Props) {
    if (!keyword) return null;

    const filtered = useMemo(() => {
        const lowercasedKeyword = keyword.toLowerCase();
        return medicines.filter((m) =>
            m.name.toLowerCase().includes(lowercasedKeyword)
        );
    }, [keyword]);

    return (
        <div className="absolute top-16 w-full bg-white border border-gray-200 rounded-2xl py-2 shadow-md z-10">
            {filtered.length > 0 ? (
                filtered.map((medicine) => (
                    <AutoCompleteItem key={medicine.id} medicine={medicine} onSelect={onSelect} />
                ))
            ) : (
                <div className="px-4 py-2 text-sm text-gray-400">
                    검색 결과가 없습니다.
                </div>
            )}
        </div>
    );
}
