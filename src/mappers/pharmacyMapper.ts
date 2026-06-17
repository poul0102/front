import { PharmacyLocationDto } from "@/dto/pharmacy.dto";
import { PharmacyLocation } from "@/types/pharmacy";

export function toPharmacyLocation(dto: PharmacyLocationDto): PharmacyLocation {
    return {
        id: dto.id,
        name: dto.name,
        lng: dto.x,
        lat: dto.y,
    };
}

export function toPharmacyLocationList(dtoList?: PharmacyLocationDto[] | null): PharmacyLocation[] {
    return dtoList?.map(toPharmacyLocation) ?? [];
}
