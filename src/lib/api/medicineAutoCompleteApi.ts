import { MedicineAutoCompleteDto } from "@/dto/medicineAutoComplete.dto";

export const fetchMedicineAutoComplete = async (keyword: string): Promise<MedicineAutoCompleteDto[]> => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/medicines/autocomplete?keyword=${keyword}`
    );

    const json = await res.json();

    return json.data;
}