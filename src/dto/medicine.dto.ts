export interface MedicineDto {
    id: number
    itemSeq: string
    itemName: string
    entpName: string
}

export interface MedicineAutoCompleteDto {
    itemName: string;
};

export interface MedicineDetailDto {
    id: number;
    itemSeq: string;
    itemName: string;
    entpName: string;
    information: string;
}
