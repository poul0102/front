const ACCESS_TOKEN = "accessToken";
const REFRESH_TOKEN = "refreshToken";

function getCookie(name: string) {
    if (typeof document === 'undefined') {
        return null;
    }
    const match = document.cookie.match(new RegExp('(^|;\\s*)' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[2]) : null;
}

export function setTokens(accessToken: string, refreshToken: string) {
    if (typeof document === 'undefined') {
        return;
    }

    document.cookie = `${ACCESS_TOKEN}=${encodeURIComponent(accessToken)}; path=/; Secure; SameSite=Lax`;
    document.cookie = `${REFRESH_TOKEN}=${encodeURIComponent(refreshToken)}; path=/; Secure; SameSite=Lax`;
}

export function getAccessToken() {
    return getCookie(ACCESS_TOKEN);
}

export function getRefreshToken() {
    return getCookie(REFRESH_TOKEN);
}

export function clearTokens() {
    if (typeof document === 'undefined') {
        return
    }
    document.cookie = "accessToken=; path=/; max-age=0";
    document.cookie = "refreshToken=; path=/; max-age=0";
}