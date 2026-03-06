export type Medicine = {
    id: number
    name: string
    company: string
}

export type AutoCompleteMedicine = Pick<Medicine, "id" | "name">
