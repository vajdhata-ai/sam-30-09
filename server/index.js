import express from 'express';
console.log('--- BACKEND BOOTING UP: ' + new Date().toLocaleTimeString() + ' ---');
console.log('--- VERIFICATION VERSION: 9.0 ---');
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import Redis from 'ioredis';
import hpp from 'hpp';
import xss from 'xss-clean';

console.log('[Startup] Importing routes...');
import authRoutes from './routes/auth.js';
import aiRoutes from './routes/ai.js';
import ttsRoutes from './routes/tts.js';
console.log('[Startup] Routes imported.');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from server directory first, then fall back to root
dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config(); // Also load root .env for any missing vars


const app = express();
const PORT = process.env.PORT || 5050; // Consolidated to port 5050

app.disable('x-powered-by');
app.set('trust proxy', 1); // correct client IPs behind Vercel's proxy, so rate limits are per-client

// Security Middleware
app.use(helmet({
    // The SPA sends its own CSP from vercel.json; a second one here would conflict
    contentSecurityPolicy: false,
    // Media in /content-media is consumed by the app from a different origin
    crossOriginResourcePolicy: { policy: 'cross-origin' }
}));
app.use(xss()); // Prevent XSS attacks
app.use(hpp()); // Prevent HTTP Parameter Pollution

// Redis Client Configuration (Graceful Fallback)
let redisClient;
if (process.env.REDIS_URL) {
    redisClient = new Redis(process.env.REDIS_URL);
    redisClient.on('error', (err) => console.warn('[Redis] Connection Error:', err.message));
    redisClient.on('connect', () => console.log('[Redis] Connected for Rate Limiting & Caching'));
}

// Rate Limiting (Cluster aware if Redis is provided)
const createLimiter = (maxRequests, windowMin) => rateLimit({
    windowMs: windowMin * 60 * 1000,
    max: maxRequests,
    standardHeaders: true,
    legacyHeaders: false,
    // Gracefully fallback to memory if Redis isn't configured/fails, ensuring seamless UX
    store: redisClient ? new RedisStore({
        sendCommand: (...args) => redisClient.call(...args)
    }) : undefined,
    message: { error: 'Too many requests from this IP, please try again after a short while.' }
});

// Standard API Rate Limit
app.use('/api', createLimiter(500, 15)); // 500 requests per 15 minutes for general endpoints

// Stricter API Limit for AI generation endpoints to prevent bot-draining
app.use('/api/ai/podcast', createLimiter(30, 15));
app.use('/api/ai/groq', createLimiter(100, 15));
app.use('/api/ai/generate-paper', createLimiter(30, 15));

// CORS Configuration — deny by default.
// The previous `|| true` meant "allow every origin" whenever ALLOWED_ORIGINS was
// unset, which in production is a wide-open door.
const allowedOrigins = (process.env.ALLOWED_ORIGINS || process.env.APP_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);

const isOriginAllowed = (origin) => {
    if (!origin) return true; // same-origin and server-to-server requests send no Origin
    if (allowedOrigins.includes(origin)) return true;
    // Loopback is permitted in development only
    if (process.env.NODE_ENV !== 'production') {
        return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    }
    return false;
};

const corsOptions = {
    origin(origin, callback) {
        if (isOriginAllowed(origin)) return callback(null, true);
        return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: '5mb' })); // Increased limit for document processing

// Serve NCC ARMED SENIORS content media
const mediaRoot = path.join(__dirname, '..', 'NCC ARMED SENIORS');
app.use('/content-media', express.static(mediaRoot, {
    acceptRanges: true,
    maxAge: '1d'
}));

// Health check endpoint for deployment monitoring
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/ai', ttsRoutes);

// Unknown API paths get JSON, never the SPA shell
app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Not found' });
});

// Last-resort error handler: log the detail, return none of it
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
    console.error('[Unhandled]', err?.stack || err?.message || err);

    if (err?.message === 'Not allowed by CORS') {
        return res.status(403).json({ error: 'Origin not allowed' });
    }

    const bodyTooLarge = err?.type === 'entity.too.large';
    if (bodyTooLarge) {
        return res.status(413).json({ error: 'Request body too large' });
    }

    res.status(err?.status && err.status < 500 ? err.status : 500).json({
        error: process.env.NODE_ENV === 'production'
            ? 'Something went wrong on our side.'
            : (err?.message || 'Server error')
    });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(__dirname, '..', 'dist');
    app.use(express.static(distPath));

    // Handle SPA routing - serve index.html for all non-API routes
    app.get('*', (req, res) => {
        if (!req.path.startsWith('/api')) {
            res.sendFile(path.join(distPath, 'index.html'));
        }
    });
}

// Database Connection
// Change 'localhost' to '127.0.0.1'
const MONGODB_URI = process.env.MONGODB_URI;

// Check if we are in production/Vercel and trying to connect to localhost (which fails)
const isLocalhostDb = MONGODB_URI?.includes('localhost') || MONGODB_URI?.includes('127.0.0.1');
const shouldConnect = MONGODB_URI && (!process.env.VERCEL || !isLocalhostDb);

if (shouldConnect) {
    // 1 Million User Scale:
    // Configure massive connection pooling (100 concurrent pipes per CPU core) to prevent DB bottlenecking
    mongoose.connect(MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
        maxPoolSize: 100, // Handle up to 100 concurrent connections per node cluster
        family: 4 // Force IPv4 routing for faster DNS resolution
    })
        .then(() => console.log('MongoDB Connected (Pool Size: 100)'))
        .catch(err => console.error('MongoDB Connection Error:', err.message));
} else {
    console.log('MongoDB URI missing or invalid for production. Skipping database connection.');
}

// Basic Route
app.get('/', (req, res) => {
    res.send('Atlas API Server Running');
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// Only start the server if running directly (dev/prod server), not when imported by Vercel
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
    console.log(`[Startup] Attempting to listen on port ${PORT}...`);
    app.listen(PORT, () => {
        console.log(`[Startup] Server successfully running on port ${PORT}`);
        console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);

        // Masked key logging for verification
        const mask = (key) => key ? `${key.substring(0, 4)}...${key.substring(key.length - 2)}` : 'MISSING';
        console.log(`[AI Status] Gemini Key: ${mask(process.env.GEMINI_API_KEY)}`);
        console.log(`[AI Status] Groq Key: ${mask(process.env.GROQ_API_KEY)}`);
    });
}

export default app;
