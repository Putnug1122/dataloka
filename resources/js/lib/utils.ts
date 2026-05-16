import { InertiaLinkProps } from '@inertiajs/react';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function isSameUrl(
    url1: NonNullable<InertiaLinkProps['href']>,
    url2: NonNullable<InertiaLinkProps['href']>,
) {
    return resolveUrl(url1) === resolveUrl(url2);
}

export function resolveUrl(url: NonNullable<InertiaLinkProps['href']>): string {
    return typeof url === 'string' ? url : url.url;
}

/** Read a cookie value by name. */
function getCookie(name: string): string {
    const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : '';
}

/** CSRF token from the meta tag (set once on full page load). */
export function getCsrfToken(): string {
    return document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '';
}

/** Headers for same-origin JSON requests that require Laravel CSRF verification.
 *  Prefers the XSRF-TOKEN cookie (always in sync with the session) over the
 *  meta-tag value which can become stale during SPA navigation. */
export function laravelJsonFetchHeaders(): HeadersInit {
    const xsrf = getCookie('XSRF-TOKEN');
    const headers: Record<string, string> = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    };
    if (xsrf) {
        headers['X-XSRF-TOKEN'] = xsrf;
    } else {
        headers['X-CSRF-TOKEN'] = getCsrfToken();
    }
    return headers;
}

/**
 * fetch() wrapper that retries once on a 419 (CSRF token mismatch).
 * On the retry it re-reads the XSRF-TOKEN cookie so a rotated token is picked up.
 */
export async function csrfFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    const res = await fetch(input, init);
    if (res.status === 419) {
        // Token may have rotated — rebuild headers and retry once.
        const retryInit: RequestInit = { ...init, headers: { ...laravelJsonFetchHeaders() } };
        return fetch(input, retryInit);
    }
    return res;
}
