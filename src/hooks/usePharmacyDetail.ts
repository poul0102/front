import { fetchPharmacyDetail } from "@/lib/api/pharmacy/pharmacyDetailApi";
import { useQuery } from "@tanstack/react-query";

export function usePharmacyDetail(id: number | null) {
    return useQuery({
        queryKey: ["pharmacy-detail", id],
        queryFn: () => fetchPharmacyDetail(id!),
        enabled: id !== null,
    });
}
