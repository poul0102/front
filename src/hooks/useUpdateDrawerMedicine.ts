import { UpdateMedicineDto } from "@/dto/drawer.dto";
import { updateDrawerMedicine } from "@/lib/api/drawer/drawerApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateDrawerMedicine() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: UpdateMedicineDto }) => updateDrawerMedicine(id, data),

        onMutate: async (updateMedicine) => {
            await queryClient.cancelQueries({ queryKey: ["drawer-medicines"] });

            const previousDate = queryClient.getQueriesData({ queryKey: ["drawer-medicines"] });

            queryClient.setQueriesData({ queryKey: ["drawer-medicines"] }, (oldData: any) => {
                if (!oldData) return oldData;

                return {
                    ...oldData,
                    pages: oldData.pages.map((page: any) => ({
                        ...page,
                        content: page.content.map((medicine: any) =>
                            medicine.id === updateMedicine.id
                                ? { ...medicine, ...updateMedicine.data }
                                : medicine
                        ),
                    })),
                };
            });

            return { previousDate };
        },

        onError: (_err, _variables, context) => {
            context?.previousDate.forEach(([Key, data]: any) => {
                queryClient.setQueryData(Key, data);
            });
        },

        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["drawer-medicines"] });
        }
    });
}
