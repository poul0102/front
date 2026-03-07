export type Medicine = {
    id: number;
    seq: string;
    name: string;
    company: string;
};

export type MedicineDetail = Medicine & {
    information: {
        efcyQesitm: string | null;
        useMethodQesitm: string | null;
        atpnWarnQesitm: string | null;
        atpnQesitm: string | null;
        intrcQesitm: string | null;
        seQesitm: string | null;
        depositMethodQesitm: string | null;
    };
}

export type AutoCompleteMedicine = Pick<Medicine, "name">
