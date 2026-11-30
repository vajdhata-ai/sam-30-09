import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

function serveContentMedia() {
    return {
        name: 'serve-content-media',
        configureServer(server) {
            server.middlewares.use('/content-media', (req, res, next) => {
                const safeUrl = decodeURIComponent(req.url.split('?')[0]);
                const filePath = path.join(process.cwd(), 'NCC ARMED SENIORS', safeUrl);

                if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
                    return next();
                }

                const stat = fs.statSync(filePath);
                const fileSize = stat.size;
                const range = req.headers.range;

                const ext = path.extname(filePath).toLowerCase();
                const mimeTypes = {
                    '.mp4': 'video/mp4',
                    '.m4a': 'audio/mp4',
                    '.mp3': 'audio/mpeg',
                    '.pdf': 'application/pdf',
                    '.png': 'image/png',
                    '.jpg': 'image/jpeg',
                    '.jpeg': 'image/jpeg'
                };
                const contentType = mimeTypes[ext] || 'application/octet-stream';

                if (range) {
                    const parts = range.replace(/bytes=/, "").split("-");
                    const start = parseInt(parts[0], 10);
                    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
                    const chunksize = (end - start) + 1;
                    const file = fs.createReadStream(filePath, { start, end });
                    const head = {
                        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                        'Accept-Ranges': 'bytes',
                        'Content-Length': chunksize,
                        'Content-Type': contentType,
                    };
                    res.writeHead(206, head);
                    file.pipe(res);
                } else {
                    const head = {
                        'Content-Length': fileSize,
                        'Content-Type': contentType,
                        'Accept-Ranges': 'bytes'
                    };
                    res.writeHead(200, head);
                    fs.createReadStream(filePath).pipe(res);
                }
            });
        }
    };
}

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(), serveContentMedia()],
    build: {
        outDir: 'dist',
    },
    server: {
        port: 8080,
        proxy: {
            '/api': {
                target: 'http://localhost:5050',
                changeOrigin: true,
                secure: false
            },
            '/sarvam-api': {
                target: 'https://api.sarvam.ai',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/sarvam-api/, ''),
                secure: false
            }
        }
    }
})

