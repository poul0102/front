import { MedicineDetailDto } from "@/dto/medicineDetail.dto";

export const fetchMedicineDetail = async (id: number): Promise<MedicineDetailDto> => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/medicines/${id}`
    );

    if (!res.ok) {
        throw new Error("약품 정보를 가져오는 데 실패했습니다.");
    }

    const json = await res.json();

    return json.data;
}