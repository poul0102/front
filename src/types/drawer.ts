export type DrawerMedicine = {
    id: number;
    seq: string;
    name: string;
    expirationDate: string;
    quantity: number;
};

export type DrawerAutoCompleteMedicine = Pick<DrawerMedicine, "name">
