import { DrawerAutoCompleteDto, DrawerMedicineDto } from "@/dto/drawer.dto";
import { DrawerAutoCompleteMedicine, DrawerMedicine } from "@/types/drawer";

export function toDrawerMedicine(dto: DrawerMedicineDto): DrawerMedicine {
    return {
        id: dto.id,
        seq: dto.itemSeq,
        name: dto.itemName,
        expirationDate: dto.expirationDate,
        quantity: dto.quantity,
    };
}

export function toDrawerMedicineList(dtoList: DrawerMedicineDto[]): DrawerMedicine[] {
    return dtoList.map(toDrawerMedicine);
}

export function toDrawerAutoCompleteMedicine(dto: DrawerAutoCompleteDto): DrawerAutoCompleteMedicine {
    return {
        name: dto.itemName.trim(),
    };
}

export function toDrawerAutoCompleteMedicineList(dtoList: DrawerAutoCompleteDto[]): DrawerAutoCompleteMedicine[] {
    return dtoList.map(toDrawerAutoCompleteMedicine);
}
