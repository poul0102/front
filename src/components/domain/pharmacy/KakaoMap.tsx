"use client";

import { PharmacyLocationRequestDto } from "@/dto/pharmacy.dto";
import { useCurrentLocation } from "@/hooks/useCurrentLocation";
import { useKakaoMap } from "@/hooks/useKakaoMap";
import { usePharmacyLocations } from "@/hooks/usePharmacyLocations";
import { getKakaoMapSdkUrl } from "@/lib/kakao";
import { PharmacyLocation } from "@/types/pharmacy";
import Script from "next/script";
import { useCallback, useEffect, useState } from "react";

const EMPTY_PHARMACIES: PharmacyLocation[] = [];

type Props = {
    targetPharmacyId?: number | null;
    targetPharmacyTs?: number;
};

export default function KakaoMap({ targetPharmacyId, targetPharmacyTs }: Props) {
    const [isLoaded, setIsLoaded] = useState(false);
    const { location, status } = useCurrentLocation();
    const [bounds, setBounds] = useState<PharmacyLocationRequestDto | null>(null);

    useEffect(() => {
        const { kakao } = window as any;

        if (kakao && kakao.maps) { setIsLoaded(true) };
    }, []);

    const { data: pharmacies = EMPTY_PHARMACIES } = usePharmacyLocations(bounds, !!bounds);
    const handleBoundsChange = useCallback((newBounds: PharmacyLocationRequestDto) => { setBounds(newBounds); }, []);

    useKakaoMap("map", location, status !== "loading" && isLoaded, pharmacies, handleBoundsChange, targetPharmacyId, targetPharmacyTs);

    return (
        <>
            <Script
                src={getKakaoMapSdkUrl()}
                strategy="afterInteractive"
                onLoad={() => setIsLoaded(true)}
            />
            <div id="map" style={{ width: "100%", height: "100vh" }} />
        </>
    );
}
