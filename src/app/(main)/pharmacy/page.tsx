"use client";

import SearchBar from "@/components/common/SearchBar";
import KakaoMap from "@/components/domain/pharmacy/KakaoMap";
import PharmacyAutoComplete from "@/components/domain/pharmacy/PharmacyAutoComplete";
import { useDebounce } from "@/hooks/useDebounce";
import { useCallback, useState } from "react";

export default function PharmacyPage() {
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [targetPharmacy, setTargetPharmacy] = useState<{ id: number, ts: number } | null>(null);

  const debouncedKeyword = useDebounce(keyword, 300);

  const handleAction = useCallback((searchTerm: string, id?: number | string) => {
    setSearchKeyword(searchTerm);
    setKeyword("");
    if (id !== undefined) {
      setTargetPharmacy({ id: Number(id), ts: Date.now() });
    }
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

        {keyword && (
          <PharmacyAutoComplete
            keyword={debouncedKeyword}
            onSelect={handleAction}
          />
        )}
      </div>
      <KakaoMap targetPharmacyId={targetPharmacy?.id ?? null} targetPharmacyTs={targetPharmacy?.ts} />
    </div>
  );
}
