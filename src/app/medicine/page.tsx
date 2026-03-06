"use client";

import ContentWrapper from "@/components/common/ContentWrapper";
import AutoCompleteList from "@/components/domain/medicine/AutoCompleteList";
import MedicineList from "@/components/domain/medicine/MedicineList";
import SearchBar from "@/components/domain/medicine/SearchBar";
import { useState } from "react";

export default function MedicinePage() {
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");

  const handleSelect = (value: string) => {
    setSearchKeyword(value);
    setKeyword("");
  };

  return (
    <ContentWrapper>

      <div className="relative">
        <SearchBar
          keyword={keyword}
          setKeyword={setKeyword}
          onSearch={() => {
            setSearchKeyword(keyword);
            setKeyword("");
          }}
        />

        {keyword && (
          <AutoCompleteList
            keyword={keyword}
            onSelect={handleSelect}
          />
        )}
      </div>
      
      <MedicineList keyword={searchKeyword} />

    </ContentWrapper>
  );
}
