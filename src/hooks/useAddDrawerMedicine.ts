import { AddMedicineDto } from "@/dto/drawer.dto";
import { addDrawerMedicine } from "@/lib/api/drawer/drawerApi";
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function useAddDrawerMedicine() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: AddMedicineDto) => addDrawerMedicine(data),

        onMutate: async (newMedicine) => {
            await queryClient.cancelQueries({ queryKey: ["drawer-medicines"] });

            const previousDate = queryClient.getQueriesData({ queryKey: ["drawer-medicines"] });

            queryClient.setQueriesData({ queryKey: ["drawer-medicines"] }, (oldData: any) => {
                if (!oldData) return oldData;

                const optimisticItem = {
                    id: Date.now(),
                    name: newMedicine.itemSeq,
                    expirationDate: newMedicine.expirationDate,
                    quantity: newMedicine.quantity,
                };

                return {
                    ...oldData,
                    pages: oldData.pages.map((page: any, index: number) =>
                        index === 0
                            ? {
                                ...page,
                                content: [optimisticItem, ...page.content],
                            }
                            : page
                    ),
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
