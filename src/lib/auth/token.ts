const ACCESS_TOKEN = "accessToken";
const REFRESH_TOKEN = "refreshToken";

function getCookie(name: string) {
    if (typeof document === 'undefined') {
        return null;
    }
    const cookies = document.cookie.split(";");
    for (const cookie of cookies) {
        const trimmedCookie = cookie.trim();
        const separatorIndex = trimmedCookie.indexOf("=");
        if (separatorIndex === -1) {
            continue;
        }

        const key = trimmedCookie.substring(0, separatorIndex);
        if (key === name) {
            return decodeURIComponent(trimmedCookie.substring(separatorIndex + 1));
        }
    }

    return null;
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