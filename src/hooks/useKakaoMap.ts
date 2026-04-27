import { useEffect } from "react";

export function useKakaoMap(containerId: string) {
    useEffect(() => {
        const loadMap = () => {
            const { kakao } = window as any;

            if (!kakao || !kakao.maps) return;

            kakao.maps.load(() => {
                const container = document.getElementById(containerId);

                if (!container) return;

                const options = {
                    // TODO: 사용자의 현재 위치로 변경
                    center: new kakao.maps.LatLng(37.5665, 126.9780),
                    level: 3,
                };

                new kakao.maps.Map(container, options);
            });
        };

        if ((window as any).kakao?.maps) {
            loadMap();
        }
    }, [containerId]);
}
