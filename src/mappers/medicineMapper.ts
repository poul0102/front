import { MedicineDto } from "@/dto/medicine.dto";
import { MedicineAutoCompleteDto } from "@/dto/medicineAutoComplete.dto";
import { MedicineDetailDto } from "@/dto/medicineDetail.dto";
import { AutoCompleteMedicine, Medicine, MedicineDetail } from "@/types/medicine";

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

export function toAutoCompleteMedicine(dto: MedicineAutoCompleteDto): AutoCompleteMedicine {
    return {
        name: dto.itemName.trim(),
    };
}

export function toAutoCompleteMedicineList(dtoList: MedicineAutoCompleteDto[]): AutoCompleteMedicine[] {
    return dtoList.map(toAutoCompleteMedicine);
}

export function toMedicineDetail(dto: MedicineDetailDto): MedicineDetail {
    return {
        id: dto.id,
        seq: dto.itemSeq,
        name: dto.itemName,
        company: dto.entpName,
        information: (() => {
            try {
                return JSON.parse(dto.information);
            } catch (e) {
                console.error(`ID ${dto.id} 약품의 상세 정보 JSON을 파싱하는 데 실패했습니다.`, e);
                return {efcyQesitm: null, useMethodQesitm: null, atpnWarnQesitm: null, atpnQesitm: null, intrcQesitm: null, seQesitm: null, depositMethodQesitm: null}
            }
        })(),
    }
}
