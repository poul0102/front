type Item = {
    name: string;
}

type Props = {
    items: Item[];
    isLoading?: boolean;
    onSelect: (value: string) => void;
}

export default function AutoCompleteList({ items, isLoading, onSelect }: Props) {
    return (
        <div className="absolute top-16 w-full bg-white border border-gray-200 rounded-2xl py-2 shadow-md z-10">
            {isLoading && (
                <div className="px-4 py-2 text-sm text-gray-400">
                    검색 중...
                </div>
            )}

            {items.length > 0 ? (
                items.map((item) => (
                    <button
                        key={item.name}
                        type="button"
                        onClick={() => onSelect(item.name)}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer"
                    >
                        {item.name}
                    </button>
                ))
            ) : (
                <div className="px-4 py-2 text-sm text-gray-400">
                    검색 결과가 없습니다.
                </div>
            )}
        </div >
    );
}
