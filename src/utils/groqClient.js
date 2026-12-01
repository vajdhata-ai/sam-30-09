/**
 * groqClient.js — talks to our own /api/ai/groq endpoint.
 *
 * The Groq key never reaches the browser. The server verifies the Firebase ID
 * token, enforces the per-user rate limit and quota, then calls Groq.
 * Signature is unchanged so every existing caller keeps working.
 */

import { serverPost, isRateLimitError } from './serverAI';

const DEFAULT_MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct';

// Server-side models, in order of throughput.
const FALLBACK_CHAIN = [
    'meta-llama/llama-4-scout-17b-16e-instruct',
    'llama-3.3-70b-versatile',
    'llama-3.1-8b-instant'
];

export async function callGroq(messages, model, isVision = false, options = {}, _retryCount = 0) {
    const payload = {
        messages,
        model: model || DEFAULT_MODEL
    };

    if (options.temperature !== undefined) payload.temperature = options.temperature;
    if (options.max_tokens !== undefined) payload.max_tokens = options.max_tokens;
    if (options.response_format) payload.response_format = options.response_format;

    try {
        return await serverPost('/api/ai/groq', payload);
    } catch (error) {
        // One polite retry on a rate limit, stepping down the model chain.
        if (isRateLimitError(error) && _retryCount < 2) {
            const currentIdx = FALLBACK_CHAIN.indexOf(payload.model);
            const nextModel = currentIdx >= 0 ? FALLBACK_CHAIN[currentIdx + 1] : undefined;
            await new Promise((resolve) => setTimeout(resolve, 2000 * (_retryCount + 1)));
            return callGroq(messages, nextModel, isVision, options, _retryCount + 1);
        }
        throw error;
    }
}

export default callGroq;
