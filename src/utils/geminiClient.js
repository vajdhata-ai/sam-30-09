/**
 * geminiClient.js — Gemini, via our own API.
 *
 * Previously this file held VITE_GEMINI_API_KEY and called Google from the
 * browser, which published the key to every visitor. It now posts to
 * /api/ai/groq with a Gemini model name; the server owns the key.
 *
 * Returns the same OpenAI-shaped response, so callers are unchanged.
 */

import { serverPost } from './serverAI';

const GEMINI_MODEL = 'gemini-2.0-flash';

export async function callGemini(messages, model) {
    const geminiModel = typeof model === 'string' && model.includes('gemini')
        ? model
        : GEMINI_MODEL;

    return serverPost('/api/ai/groq', {
        messages,
        model: geminiModel
    });
}

export const callGeminiDirect = callGemini;

export default callGemini;
