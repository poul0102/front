export type Medicine = {
    id: number
    seq: string
    name: string
    company: string
}

export type AutoCompleteMedicine = Pick<Medicine, "id" | "name">
