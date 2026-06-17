import { PharmacyLocation } from "@/types/pharmacy";
import { useEffect, useRef, useState } from "react";

type LatLng = {
    lat: number;
    lng: number;
};

type Bounds = {
    southLat: number;
    northLat: number;
    westLng: number;
    eastLng: number;
};

type PharmacyMarkerInfo = {
    marker: any;
    clickHandler: () => void;
}

export function useKakaoMap(containerId: string, location: LatLng | null, enabled: boolean, pharmacies: PharmacyLocation[] = [], onBoundsChange?: (bounds: Bounds) => void) {
    const mapRef = useRef<any>(null);
    const markerRef = useRef<any>(null);
    const pharmacyMarkersRef = useRef<Map<number, PharmacyMarkerInfo>>(new Map());
    const infoOverlayRef = useRef<any>(null);
    const [isMapReady, setIsMapReady] = useState(false);

    const closeActiveOverlay = () => {
        if (infoOverlayRef.current) {
            infoOverlayRef.current.setMap(null);
            infoOverlayRef.current = null;
        }
    };

    const onBoundsChangeRef = useRef(onBoundsChange);
    useEffect(() => {
        onBoundsChangeRef.current = onBoundsChange;
    }, [onBoundsChange]);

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

                const triggerBoundsChange = () => {
                    if (onBoundsChangeRef.current) {
                        const bounds = mapRef.current.getBounds();
                        const sw = bounds.getSouthWest();
                        const ne = bounds.getNorthEast();
                        onBoundsChangeRef.current({
                            southLat: sw.getLat(),
                            northLat: ne.getLat(),
                            westLng: sw.getLng(),
                            eastLng: ne.getLng(),
                        });
                    }
                };

                kakao.maps.event.addListener(mapRef.current, "idle", triggerBoundsChange);
                kakao.maps.event.addListener(mapRef.current, "click", closeActiveOverlay);
                kakao.maps.event.addListener(mapRef.current, "dragstart", closeActiveOverlay);
                kakao.maps.event.addListener(mapRef.current, "zoom_start", closeActiveOverlay);

                triggerBoundsChange();
                setIsMapReady(true);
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

    useEffect(() => {
        const { kakao } = window as any;
        if (!mapRef.current || !kakao || !kakao.maps || !isMapReady) return;

        const currentPharmacyIds = new Set(pharmacies.map((pharmacy) => pharmacy.id));

        pharmacyMarkersRef.current.forEach((value, id) => {
            if (!currentPharmacyIds.has(id)) {
                kakao.maps.event.removeListener(value.marker, "click", value.clickHandler);
                value.marker.setMap(null);
                pharmacyMarkersRef.current.delete(id);
            }
        });

        const pharmacyMarkerImage = new kakao.maps.MarkerImage(
            "/pharmacy-marker.png",
            new kakao.maps.Size(40, 60),
            {
                offset: new kakao.maps.Point(20, 60),
            }
        );

        pharmacies.forEach((pharmacy) => {
            if (pharmacyMarkersRef.current.has(pharmacy.id)) return;

            const position = new kakao.maps.LatLng(pharmacy.lat, pharmacy.lng);

            const marker = new kakao.maps.Marker({
                position,
                image: pharmacyMarkerImage,
                clickable: true,
            });

            marker.setMap(mapRef.current);

            const clickHandler = () => {
                closeActiveOverlay();

                const popupContent = document.createElement("div");
                popupContent.style.cssText = `
                    position: relative;
                    margin-bottom: 60px;
                    padding: 10px 16px;
                    background-color: #ffffff;
                    border-radius: 12px;
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
                    border: 1px solid #e5e7eb;
                    min-width: 120px;
                    text-align: center;
                `;

                const title = document.createElement("h4");
                title.style.cssText = `
                    margin: 0;
                    font-size: 13px;
                    font-weight: 600;
                    color: #1f2937;
                    font-family: 'Inter', sans-serif;
                    white-space: nowrap;
                `;
                title.innerText = pharmacy.name;
                popupContent.appendChild(title);

                const arrow = document.createElement("div");
                arrow.style.cssText = `
                    position: absolute;
                    bottom: -6px;
                    left: 50%;
                    transform: translateX(-50%) rotate(45deg);
                    width: 10px;
                    height: 10px;
                    background-color: #ffffff;
                    border-right: 1px solid #e5e7eb;
                    border-bottom: 1px solid #e5e7eb;
                `;
                popupContent.appendChild(arrow);

                popupContent.onclick = (event) => {
                    event.stopPropagation();
                };

                const customOverlay = new kakao.maps.CustomOverlay({
                    position,
                    content: popupContent,
                    xAnchor: 0.5,
                    yAnchor: 1.0,
                });

                customOverlay.setMap(mapRef.current);
                infoOverlayRef.current = customOverlay;
            };

            kakao.maps.event.addListener(marker, "click", clickHandler);
            pharmacyMarkersRef.current.set(pharmacy.id, { marker, clickHandler });
        });

        return () => { closeActiveOverlay(); };
    }, [pharmacies, isMapReady]);

    useEffect(() => {
        return () => {
            const { kakao } = window as any;

            if (kakao?.maps) {
                pharmacyMarkersRef.current.forEach((value) => {
                    kakao.maps.event.removeListener(value.marker, "click", value.clickHandler);
                    value.marker.setMap(null);
                });
            }

            pharmacyMarkersRef.current.clear();
            closeActiveOverlay();
        };
    }, []);
}
