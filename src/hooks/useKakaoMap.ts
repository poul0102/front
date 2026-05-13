import { useEffect, useRef } from "react";

type LatLng = {
    lat: number;
    lng: number;
};

export function useKakaoMap(containerId: string, location: LatLng | null, enabled: boolean) {
    const mapRef = useRef<any>(null);
    const markerRef = useRef<any>(null);

    useEffect(() => {
        if (!enabled || !location) return;

        const { kakao } = window as any;
        if (!kakao || !kakao.maps) return;

        kakao.maps.load(() => {
            const container = document.getElementById(containerId);
            if (!container) return;

            const position = new kakao.maps.LatLng(location.lat, location.lng);

            if (!mapRef.current) {
                mapRef.current = new kakao.maps.Map(container, {
                    center: position,
                    level: 3,
                });
            } else {
                mapRef.current.setCenter(position);
            }

            if (!markerRef.current) {
                markerRef.current = new kakao.maps.Marker({ position });
                markerRef.current.setMap(mapRef.current);
            } else {
                markerRef.current.setPosition(position);
            }
        });
    }, [containerId, location, enabled]);
}
