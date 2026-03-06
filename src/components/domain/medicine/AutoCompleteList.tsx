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

    const lowercasedKeyword = keyword.toLowerCase();
    const filtered = medicines.filter((m) =>
        m.name.toLowerCase().includes(lowercasedKeyword)
    );

    if (filtered.length === 0) {
        return (
            <div className="absolute top-16 w-full bg-white border border-gray-200 rounded-2xl py-2 shadow-md">
                <div className="px-4 py-2 text-sm text-gray-400">
                    검색 결과가 없습니다.
                </div>
            </div>
        );
    }

    return (
        <div className="absolute top-16 w-full bg-white border border-gray-200 rounded-2xl py-2 shadow-md z-10">

            {filtered.map((medicine) => (
                <AutoCompleteItem key={medicine.id} medicine={medicine} onSelect={onSelect} />
            ))}

        </div>
    );
}
