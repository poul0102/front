"use client";

import SearchBar from "@/components/common/SearchBar";
import KakaoMap from "@/components/domain/pharmacy/KakaoMap";
import { useDebounce } from "@/hooks/useDebounce";
import { useCallback, useState } from "react";

export default function PharmacyPage() {
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");

  const debouncedKeyword = useDebounce(keyword, 300);

  const handleAction = useCallback((searchTerm: string) => {
    setSearchKeyword(searchTerm);
    setKeyword("");
  }, []);

  return (
    <div className="relative">
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md">
        <SearchBar
          keyword={keyword}
          setKeyword={setKeyword}
          onSearch={() => handleAction(keyword)}
          placeholder="약국명을 입력하세요. (두 글자 이상)"
        />

      </div>
      <KakaoMap />
    </div>
  );
}
