import { MedicineAutoCompleteDto } from "@/dto/medicineAutoComplete.dto";

export const fetchMedicineAutoComplete = async (keyword: string): Promise<MedicineAutoCompleteDto[]> => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/medicines/autocomplete?keyword=${encodeURIComponent(keyword)}`
    );

    if (!res.ok) {
        throw new Error("자동완성 목록을 불러오는 데 실패했습니다.");
    }

    const json = await res.json();

    return json.data;
}