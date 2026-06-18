import { PharmacyDetailDto, PharmacyLocationDto } from "@/dto/pharmacy.dto";
import { PharmacyDetail, PharmacyLocation } from "@/types/pharmacy";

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

export function toPharmacyDetail(dto: PharmacyDetailDto): PharmacyDetail {
    return {
        id: dto.id,
        name: dto.name,
        address: dto.address,
        phoneNumber: dto.phoneNumber,
    };
}
