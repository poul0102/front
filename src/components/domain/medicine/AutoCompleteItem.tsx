type Medicine = {
    id: number;
    name: string;
};

type Props = {
    medicine: Medicine;
    onSelect: (value: string) => void;
}

export default function AutoCompleteItem({ medicine, onSelect }: Props) {
    return (
        <div
            onClick={() => onSelect(medicine.name)}
            className="px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
        >
            {medicine.name}
        </div>
    );
}
