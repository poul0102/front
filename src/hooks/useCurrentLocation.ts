import { useEffect, useState } from "react";

type LatLng = {
    lat: number;
    lng: number;
};

type LocationStatus =
    | "idle"
    | "loading"
    | "success"
    | "denied"
    | "error";

const DEFAULT_LOCATION: LatLng = {
    lat: 37.5665,
    lng: 126.9780,
};

export function useCurrentLocation() {
    const [location, setLocation] = useState<LatLng | null>(null);
    const [status, setStatus] = useState<LocationStatus>("idle");

    useEffect(() => {
        if (!navigator.geolocation) {
            setLocation(DEFAULT_LOCATION);
            setStatus("error");
            return;
        }

        setStatus("loading");

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setLocation({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                });
                setStatus("success");
            },
            (err) => {
                if (err.code === 1) {
                    setStatus("denied");
                } else {
                    setStatus("error");
                }

                setLocation(DEFAULT_LOCATION);
            }
        );
    }, []);

    return { location, status };
}
