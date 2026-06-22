export type PharmacyLocation = {
    id: number;
    name: string;
    lng: number;    // 경도 (x)
    lat: number;    // 위도 (y)
}

export type PharmacyDetail = {
    id: number;
    name: string;
    address: string;
    phoneNumber: string;
    lng: number;
    lat: number;
}

export type PharmacyAutoComplete = {
    id: number;
    name: string;
    location: string;
}