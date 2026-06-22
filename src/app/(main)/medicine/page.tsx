"use client";

import ContentWrapper from "@/components/common/ContentWrapper";
import MedicineList from "@/components/domain/medicine/MedicineList";
import SearchBar from "@/components/common/SearchBar";
import { useCallback, useState } from "react";
import MedicineAutoComplete from "@/components/domain/medicine/MedicineAutoComplete";
import { useDebounce } from "@/hooks/useDebounce";

export default function MedicinePage() {
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");

  const debouncedKeyword = useDebounce(keyword, 300);

  const handleAction = useCallback((searchTerm: string) => {
    setSearchKeyword(searchTerm);
    setKeyword("");
  }, []);

  return (
    <ContentWrapper>

      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[92%] max-w-md">
        <SearchBar
          keyword={keyword}
          setKeyword={setKeyword}
          onSearch={() => handleAction(keyword)}
        />

        {keyword.trim().length >= 2 && (
          <MedicineAutoComplete
            keyword={debouncedKeyword}
            onSelect={handleAction}
          />
        )}
      </div>

      <div className="pt-14">
        <MedicineList keyword={searchKeyword} />
      </div>

    </ContentWrapper>
  );
}
