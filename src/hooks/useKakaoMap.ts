import { PharmacyLocation } from "@/types/pharmacy";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./useKakaoMap.module.css";
import { fetchPharmacyDetail } from "@/lib/api/pharmacy/pharmacyDetailApi";
import { useQueryClient } from "@tanstack/react-query";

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

export function useKakaoMap(containerId: string, location: LatLng | null, enabled: boolean, pharmacies: PharmacyLocation[] = [], onBoundsChange?: (bounds: Bounds) => void, targetPharmacyId?: number | null, targetPharmacyTs?: number) {
    const mapRef = useRef<any>(null);
    const markerRef = useRef<any>(null);
    const pharmacyMarkersRef = useRef<Map<number, PharmacyMarkerInfo>>(new Map());
    const infoOverlayRef = useRef<any>(null);
    const [isMapReady, setIsMapReady] = useState(false);
    const queryClient = useQueryClient();
    const lastProcessedTs = useRef<number | undefined>(undefined);
    const lastMovedTs = useRef<number | undefined>(undefined);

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

    const triggerBoundsChange = useCallback(() => {
        if (mapRef.current && onBoundsChangeRef.current) {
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
    }, []);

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

                kakao.maps.event.addListener(mapRef.current, "idle", triggerBoundsChange);
                kakao.maps.event.addListener(mapRef.current, "click", closeActiveOverlay);
                kakao.maps.event.addListener(mapRef.current, "dragstart", closeActiveOverlay);
                kakao.maps.event.addListener(mapRef.current, "zoom_start", closeActiveOverlay);

                triggerBoundsChange();
                setIsMapReady(true);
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
                popupContent.className = styles.pharmacyPopup;

                const title = document.createElement("h4");
                title.className = styles.pharmacyPopupTitle;
                title.innerText = pharmacy.name;
                popupContent.appendChild(title);

                const info = document.createElement("div");
                info.className = styles.pharmacyPopupInfo;

                const loading = document.createElement("p");
                loading.className = styles.pharmacyPopupLoading;
                loading.innerText = "불러오는 중...";
                info.appendChild(loading);
                popupContent.appendChild(info);

                const arrow = document.createElement("div");
                arrow.className = styles.pharmacyPopupArrow;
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

                queryClient.ensureQueryData({
                    queryKey: ["pharmacy-detail", pharmacy.id],
                    queryFn: () => fetchPharmacyDetail(pharmacy.id),
                })
                    .then((detail) => {
                        if (infoOverlayRef.current !== customOverlay) return;

                        info.innerHTML = "";

                        const address = document.createElement("p");
                        address.className = styles.pharmacyPopupAddress;
                        address.innerText = detail.address;
                        info.appendChild(address);

                        if (detail.phoneNumber) {
                            const phone = document.createElement("p");
                            phone.className = styles.pharmacyPopupPhone;
                            phone.innerText = detail.phoneNumber;
                            info.appendChild(phone);
                        }

                        customOverlay.setMap(null);
                        customOverlay.setMap(mapRef.current);
                    })
                    .catch(() => {
                        if (infoOverlayRef.current !== customOverlay) return;
                        loading.innerText = "정보를 불러올 수 없습니다.";
                    });
            };

            kakao.maps.event.addListener(marker, "click", clickHandler);
            pharmacyMarkersRef.current.set(pharmacy.id, { marker, clickHandler });
        });

    }, [pharmacies, isMapReady]);

    useEffect(() => {
        if (targetPharmacyId === undefined || targetPharmacyId === null || !targetPharmacyTs || !mapRef.current) return;
        if (lastProcessedTs.current === targetPharmacyTs) return;

        let active = true;

        const info = pharmacyMarkersRef.current.get(targetPharmacyId);
        if (info) {
            const position = info.marker.getPosition();
            mapRef.current.setCenter(position);
            info.clickHandler();
            lastProcessedTs.current = targetPharmacyTs;
        } else {
            if (lastMovedTs.current !== targetPharmacyTs) {
                queryClient.ensureQueryData({
                    queryKey: ["pharmacy-detail", targetPharmacyId],
                    queryFn: () => fetchPharmacyDetail(targetPharmacyId),
                }).then((detail) => {
                    if (!active) return;

                    const { kakao } = window as any;
                    if (!kakao || !kakao.maps || !mapRef.current) return;

                    const position = new kakao.maps.LatLng(detail.lat, detail.lng);
                    mapRef.current.setCenter(position);
                    lastMovedTs.current = targetPharmacyTs;
                }).catch((error) => {
                    if (!active) return;
                    console.error("Failed to fetch pharmacy detail:", error);
                });
            }
        }

        return () => {
            active = false;
        };
    }, [targetPharmacyId, targetPharmacyTs, pharmacies, isMapReady, queryClient]);

    useEffect(() => {
        return () => {
            const { kakao } = window as any;
            if (!mapRef.current || !kakao || !kakao.maps) return;

            kakao.maps.event.removeListener(mapRef.current, "idle", triggerBoundsChange);
            kakao.maps.event.removeListener(mapRef.current, "click", closeActiveOverlay);
            kakao.maps.event.removeListener(mapRef.current, "dragstart", closeActiveOverlay);
            kakao.maps.event.removeListener(mapRef.current, "zoom_start", closeActiveOverlay);

            if (markerRef.current) {
                markerRef.current.setMap(null);
                markerRef.current = null;
            }

            pharmacyMarkersRef.current.forEach((value) => {
                kakao.maps.event.removeListener(value.marker, "click", value.clickHandler);
                value.marker.setMap(null);
            });
            pharmacyMarkersRef.current.clear();
            closeActiveOverlay();
        };
    }, []);
}
