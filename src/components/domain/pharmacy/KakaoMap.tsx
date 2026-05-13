"use client";

import { useCurrentLocation } from "@/hooks/useCurrentLocation";
import { useKakaoMap } from "@/hooks/useKakaoMap";
import { getKakaoMapSdkUrl } from "@/lib/kakao";
import Script from "next/script";
import { useEffect, useState } from "react";

export default function KakaoMap() {
    const [isLoaded, setIsLoaded] = useState(false);
    const { location, status } = useCurrentLocation();

    useEffect(() => {
        const { kakao } = window as any;

        if (kakao && kakao.maps) { setIsLoaded(true) };
    }, []);

    useKakaoMap("map", location, status !== "loading" && isLoaded);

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
