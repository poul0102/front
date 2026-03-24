type Props = {
    name: string;
    subText?: string;
    onClick?: () => void;
    rightSlot?: React.ReactNode;
}

export default function MedicineItem({ name, subText, onClick, rightSlot }: Props) {
    return (
        <div className="p-4 bg-white border border-gray-200 rounded-xl hover:shadow flex justify-between items-center">
            <div
                className="cursor-pointer min-w-0"
                onClick={onClick}
            >
                <p className="font-medium text-gray-900 truncate">{name}</p>
                {subText && (<p className="text-sm text-gray-500 mt-1 truncate">{subText}</p>)}
            </div>

            {rightSlot && (
                <div className="shrink-0 flex gap-2">
                    {rightSlot}
                </div>
            )}
        </div>
    );
}
