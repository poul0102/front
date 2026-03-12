export const ACCESS_TOKEN_COOKIE_KEY = "accessToken";
export const REFRESH_TOKEN_COOKIE_KEY = "refreshToken";

function getCookie(name: string) {
    if (typeof document === 'undefined') {
        return null;
    }
    const match = document.cookie.match(new RegExp('(^|;\\s*)' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[2]) : null;
}

export function setTokens(accessToken: string) {
    if (typeof document === 'undefined') {
        return;
    }

    document.cookie = `${ACCESS_TOKEN_COOKIE_KEY}=${encodeURIComponent(accessToken)}; path=/; Secure; SameSite=Lax`;
}

export function getAccessToken() {
    return getCookie(ACCESS_TOKEN_COOKIE_KEY);
}

export function clearTokens() {
    if (typeof document === 'undefined') {
        return
    }
    document.cookie = `${ACCESS_TOKEN_COOKIE_KEY}=; path=/; max-age=0; Secure; SameSite=Lax`;
    document.cookie = `${REFRESH_TOKEN_COOKIE_KEY}=; path=/; max-age=0; Secure; SameSite=Lax`;
}