/**
 * serverAI.js — the only sanctioned path from the browser to an AI provider.
 *
 * No provider keys live in this bundle. The browser sends the signed-in user's
 * Firebase ID token to our own API; the server verifies it, applies rate limits
 * and quota, and only then talks to Groq / Gemini / Sarvam with server-side keys.
 *
 * If this file ever needs a `VITE_*_KEY`, someone has re-introduced the exact
 * vulnerability it exists to remove.
 */

import { auth } from '../firebase';

export async function getIdToken() {
    const user = auth.currentUser;
    if (!user) {
        const err = new Error('Sign in to use the AI tools.');
        err.code = 'auth-required';
        throw err;
    }
    // Firebase caches the token and refreshes it automatically.
    return user.getIdToken();
}

/**
 * Authenticated JSON POST to this app's own API.
 * @param {string} path e.g. '/api/ai/groq'
 * @param {object} body
 * @param {{ timeoutMs?: number }} [options]
 */
export async function serverPost(path, body, { timeoutMs = 90000 } = {}) {
    const idToken = await getIdToken();

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const res = await fetch(path, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${idToken}`
            },
            credentials: 'same-origin',
            body: JSON.stringify(body),
            signal: controller.signal
        });

        const text = await res.text();
        let data = null;
        try {
            data = text ? JSON.parse(text) : null;
        } catch {
            data = { raw: text };
        }

        if (!res.ok) {
            const err = new Error(data?.error || `Request failed (${res.status})`);
            err.status = res.status;
            err.data = data;
            throw err;
        }

        return data;
    } catch (error) {
        if (error.name === 'AbortError') {
            const err = new Error('The AI service took too long to respond. Try a shorter request.');
            err.status = 504;
            throw err;
        }
        throw error;
    } finally {
        clearTimeout(timer);
    }
}

export const isRateLimitError = (error) => error?.status === 429;
export const isAuthError = (error) =>
    error?.code === 'auth-required' || error?.status === 401 || error?.status === 403;

/** A message safe to show a cadet, never a stack trace or a provider body. */
export function friendlyAIError(error) {
    if (isAuthError(error)) return 'Please sign in again to continue.';
    if (isRateLimitError(error)) return 'Too many requests right now. Wait a moment and try again.';
    if (error?.status === 504) return 'The request timed out. Try a shorter question.';
    return 'The AI service is unavailable right now. Please try again.';
}
