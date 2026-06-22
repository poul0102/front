"use client";

import ContentWrapper from "@/components/common/ContentWrapper";
import SearchBar from "@/components/common/SearchBar";
import DrawerAutoComplete from "@/components/domain/drawer/DrawerAutoComplete";
import DrawerMedicineList from "@/components/domain/drawer/DrawerMedicineList";
import { useDebounce } from "@/hooks/useDebounce";
import { useCallback, useState } from "react";

export default function DrawerPage() {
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
          <DrawerAutoComplete
            keyword={debouncedKeyword}
            onSelect={handleAction}
          />
        )}
      </div>

      <div className="pt-14">
        <DrawerMedicineList keyword={searchKeyword} />
      </div>

    </ContentWrapper>
  );
}
