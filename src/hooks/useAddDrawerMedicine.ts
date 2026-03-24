import { AddMedicineDto } from "@/dto/drawer.dto";
import { addDrawerMedicine } from "@/lib/api/drawer/drawerApi";
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useAddDrawerMedicine() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: AddMedicineDto) => addDrawerMedicine(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["drawer-medicines"] });
        },
    });
}
