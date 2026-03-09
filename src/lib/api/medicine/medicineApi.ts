import { MedicineDto } from "@/dto/medicine.dto";
import { toMedicineList } from "@/mappers/medicineMapper";
import { Medicine } from "@/types/medicine";

type MedicinePage = {
    content: Medicine[];
    last: boolean;
    number: number;
};

export async function fetchMedicines(page: number, keyword?: string): Promise<MedicinePage> {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/medicines?page=${page}&size=20&keyword=${encodeURIComponent(keyword ?? "")}`
    );

    if (!res.ok) {
        throw new Error("약품 목록을 불러오지 못했습니다.");
    }

    const data = await res.json();

    const pageData = data.data;

    const dtoList: MedicineDto[] = pageData.content;

    return {
        content: toMedicineList(dtoList),
        last: pageData.last,
        number: pageData.number,
    };
}
