const KAKAO_MAP_API_KEY = process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY;

export const getKakaoMapSdkUrl = () => {
    if (!KAKAO_MAP_API_KEY) {
        throw new Error("지도 API 키 오류");
    }

    return `//dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_MAP_API_KEY}&autoload=false&libraries=services`;
};
