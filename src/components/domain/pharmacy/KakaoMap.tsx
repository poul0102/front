"use client";

import { PharmacyLocationRequestDto } from "@/dto/pharmacy.dto";
import { useCurrentLocation } from "@/hooks/useCurrentLocation";
import { useKakaoMap } from "@/hooks/useKakaoMap";
import { usePharmacyLocations } from "@/hooks/usePharmacyLocations";
import { getKakaoMapSdkUrl } from "@/lib/kakao";
import Script from "next/script";
import { useEffect, useState } from "react";

export default function KakaoMap() {
    const [isLoaded, setIsLoaded] = useState(false);
    const { location, status } = useCurrentLocation();
    const [bounds, setBounds] = useState<PharmacyLocationRequestDto>({
        southLat: 0,
        northLat: 0,
        westLng: 0,
        eastLng: 0,
    });

    useEffect(() => {
        const { kakao } = window as any;

        if (kakao && kakao.maps) { setIsLoaded(true) };
    }, []);

    const isBoundsValid = bounds.southLat !== 0 && bounds.northLat !== 0 && bounds.westLng !== 0 && bounds.eastLng !== 0;
    const { data: pharmacies = [] } = usePharmacyLocations(bounds, isBoundsValid);
    const handleBoundsChange = (newBounds: PharmacyLocationRequestDto) => { setBounds(newBounds); };

    useKakaoMap("map", location, status !== "loading" && isLoaded, pharmacies, handleBoundsChange);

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
