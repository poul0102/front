import { PharmacyLocationRequestDto } from "@/dto/pharmacy.dto";
import { fetchPharmacyLocations } from "@/lib/api/pharmacy/pharmacyApi";
import { useQuery } from "@tanstack/react-query";

export function usePharmacyLocations(params: PharmacyLocationRequestDto | null, enabled: boolean = true) {
    return useQuery({
        queryKey: ["pharmacy-locations", params],
        queryFn: () => {
            if (!params) return [];
            return fetchPharmacyLocations(params);
        },
        enabled: enabled && !!params,
    });
}
