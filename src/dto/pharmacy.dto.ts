export interface PharmacyLocationDto {
    id: number;
    name: string;
    x: number;  // 경도 (lng)
    y: number;  // 위도 (lat)
}

export interface PharmacyLocationRequestDto {
    southLat: number;
    northLat: number;
    westLng: number;
    eastLng: number;
}

export interface PharmacyDetailDto {
    id: number;
    name: string;
    address: string;
    phoneNumber: string;
    x: number;
    y: number;
}

export interface PharmacyAutoCompleteDto {
    id: number;
    name: string;
    location: string;
}
