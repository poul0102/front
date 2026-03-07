import { MedicineDto } from "@/dto/medicine.dto";
import { Medicine } from "@/types/medicine";

export function toMedicine(dto: MedicineDto): Medicine {
    return {
        id: dto.id,
        seq: dto.itemSeq,
        name: dto.itemName,
        company: dto.entpName,
    };
}

export function toMedicineList(dtoList: MedicineDto[]): Medicine[] {
    return dtoList.map(toMedicine);
}