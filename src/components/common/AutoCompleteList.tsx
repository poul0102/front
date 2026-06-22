type Item = {
    id?: number | string;
    name: string;
}

type Props = {
    items: Item[];
    isLoading?: boolean;
    onSelect: (value: string, id?: number | string) => void;
}

export default function AutoCompleteList({ items, isLoading, onSelect }: Props) {
    return (
        <div className="absolute top-16 w-full bg-white border border-gray-200 rounded-2xl py-2 shadow-md z-10 max-h-60 overflow-y-auto">
            {isLoading && (
                <div className="px-4 py-2 text-sm text-gray-400">
                    검색 중...
                </div>
            )}

            {items.length > 0 ? (
                items.map((item) => (
                    <button
                        key={item.id ?? item.name}
                        type="button"
                        onClick={() => onSelect(item.name, item.id)}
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
