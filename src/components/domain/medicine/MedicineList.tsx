import MedicineItem from "./MedicineItem";

type Props = {
    keyword?: string;
};

const medicines = [
    { id: 1, name: "타이레놀", company: "가나다" },
    { id: 2, name: "판콜", company: "123" },
    { id: 3, name: "게보린", company: "ABC" },
    { id: 4, name: "아스피린", company: "ㄱㄴㄷ" },
    { id: 5, name: "이지엔6", company: "ZXC" },
    { id: 6, name: "게보린2", company: "999" },
]

export default function MedicineList({ keyword }: Props) {

    const filtered = keyword
    ? medicines.filter((m) => m.name.toLowerCase().includes(keyword.toLowerCase()))
    : medicines;

    return (
        <div className="mt-4 flex flex-col gap-3">

            {filtered.map((medicine) => (
                <MedicineItem
                    key={medicine.id}
                    medicine={medicine}
                />
            ))}
        </div>
    );
}
