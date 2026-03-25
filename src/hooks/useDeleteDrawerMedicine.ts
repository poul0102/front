import { deleteDrawerMedicine } from "@/lib/api/drawer/drawerApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteDrawerMedicine() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => deleteDrawerMedicine(id),

        onMutate: async (id) => {
            queryClient.cancelQueries({ queryKey: ["drawer-medicines"] });

            const previousDate = queryClient.getQueriesData({ queryKey: ["drawer-medicines"] });

            queryClient.setQueriesData({ queryKey: ["drawer-medicines"] }, (oldData: any) => {
                if (!oldData) return oldData;

                return {
                    ...oldData,
                    pages: oldData.pages.map((page: any) => ({
                        ...page,
                        content: page.content.filter((m: any) => m.id !== id),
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
