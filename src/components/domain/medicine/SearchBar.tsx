import { Search } from "lucide-react";

type Props = {
    keyword: string;
    setKeyword: (value: string) => void;
    onSearch: () => void;
};

export default function SearchBar({ keyword, setKeyword, onSearch }: Props) {
    return (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 flex items-center h-14 px-4 rounded-2xl bg-white border border-gray-200 focus-within:border-blue-500 w-[92%] max-w-md">

            <Search size={20} className="text-gray-400 mr-2" />

            <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing) return;
                    if (e.key === "Enter") {
                        onSearch();
                    }
                }}
                placeholder="약품명을 입력하세요. (2글자 이상)"
                aria-label="약품명 검색"
                className="flex-1 outline-none text-sm"
            />
        </div>
    );
}
