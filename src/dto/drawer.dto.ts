export interface AddMedicineDto {
    itemSeq: string;
    expirationDate: string;
    quantity: number;
}

export interface UpdateMedicineDto {
    expirationDate: string;
    quantity: number;
}

export interface DrawerMedicineDto {
    id: number;
    itemSeq: string;
    itemName: string;
    expirationDate: string;
    quantity:number;
}

export interface DrawerAutoCompleteDto {
    itemName: string;
}
