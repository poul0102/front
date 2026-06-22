"use client";

import SearchBar from "@/components/common/SearchBar";
import KakaoMap from "@/components/domain/pharmacy/KakaoMap";
import PharmacyAutoComplete from "@/components/domain/pharmacy/PharmacyAutoComplete";
import { useDebounce } from "@/hooks/useDebounce";
import { fetchPharmacyAutoComplete } from "@/lib/api/pharmacy/pharmacyAutoCompleteApi";
import { useCallback, useState } from "react";

export default function PharmacyPage() {
  const [keyword, setKeyword] = useState("");
  const [targetPharmacy, setTargetPharmacy] = useState<{ id: number, ts: number } | null>(null);

  const debouncedKeyword = useDebounce(keyword, 300);

  const handleAction = useCallback(async (searchTerm: string, id?: number | string) => {
    if (id !== undefined) {
      setKeyword("");
      setTargetPharmacy({ id: Number(id), ts: Date.now() });
    } else {
      const trimmedSearchTerm = searchTerm.trim();
      if (trimmedSearchTerm.length >= 2) {
        try {
          const results = await fetchPharmacyAutoComplete(trimmedSearchTerm);
          if (results && results.length > 0) {
            setKeyword("");
            setTargetPharmacy({ id: results[0].id, ts: Date.now() });
          }
        } catch (error) {
          console.error("Failed to search pharmacy:", error);
        }
      }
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

        {keyword.trim().length >= 2 && (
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
