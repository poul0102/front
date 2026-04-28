"use client";

import { useCurrentLocation } from "@/hooks/useCurrentLocation";
import { useKakaoMap } from "@/hooks/useKakaoMap";
import { getKakaoMapSdkUrl } from "@/lib/kakao";
import Script from "next/script";

export default function KakaoMap() {
    const { location, status } = useCurrentLocation();

    useKakaoMap("map", location, status !== "loading");

    return (
        <>
            <Script
                src={getKakaoMapSdkUrl()}
                strategy="afterInteractive"
            />
            <div id="map" style={{ width: "100%", height: "100vh" }} />
        </>
    );
}
