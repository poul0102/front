"use client";

import ContentWrapper from "@/components/common/ContentWrapper";
import AutoCompleteList from "@/components/domain/medicine/AutoCompleteList";
import MedicineList from "@/components/domain/medicine/MedicineList";
import SearchBar from "@/components/domain/medicine/SearchBar";
import { useCallback, useState } from "react";

export default function MedicinePage() {
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");

  const handleAction = useCallback((searchTerm: string) => {
    setSearchKeyword(searchTerm);
    setKeyword("");
  }, []);

  return (
    <ContentWrapper>

      <div className="relative">
        <SearchBar
          keyword={keyword}
          setKeyword={setKeyword}
          onSearch={() => handleAction(keyword)}
        />

        {keyword && (
          <AutoCompleteList
            keyword={keyword}
            onSelect={handleAction}
          />
        )}
      </div>

      <div className="pt-15">
        <MedicineList keyword={searchKeyword} />
      </div>

    </ContentWrapper>
  );
}
