import { PharmacyLocationRequestDto } from "@/dto/pharmacy.dto";
import { fetchPharmacyLocations } from "@/lib/api/pharmacy/pharmacyApi";
import { useQuery } from "@tanstack/react-query";

export function usePharmacyLocations(params: PharmacyLocationRequestDto, enabled: boolean = true) {
    return useQuery({
        queryKey: ["pharmacy-locations", params],
        queryFn: () => fetchPharmacyLocations(params),
        enabled: enabled && !!params.southLat && !!params.northLat && !!params.westLng && !!params.eastLng,
    });
}
