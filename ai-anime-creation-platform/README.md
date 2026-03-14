# AniBal Studio

AniBal Studio is a full-stack AI anime production platform that supports end-to-end creation workflows: script writing, character generation, scene generation, voiceovers, music, dubbing, subtitles, timeline editing, and final video composition.

## Stack

- Frontend: React + Vite + TailwindCSS + Framer Motion + Three.js (`@react-three/fiber`, `@react-three/drei`)
- Backend: Node.js + Express.js
- Database: MongoDB Atlas with Mongoose
- AI integration layer: OpenAI, Stable Diffusion adapter, TTS adapter, video generation adapter, music/SFX adapter, dubbing/subtitle adapters
- Media storage: Cloudinary adapter

## Project Structure

- `src/App.tsx`: Main AniBal Studio cinematic interface with all requested pages
- `src/utils/api.ts`: Frontend API integration helpers
- `server/src/server.js`: Express server entrypoint
- `server/src/models`: MongoDB schemas (`User`, `Project`, `GenerationJob`)
- `server/src/routes`: API route groups (`auth`, `projects`, `ai`, `uploads`)
- `server/src/controllers`: Request handlers for auth, projects, AI, uploads
- `server/src/services/ai`: AI provider wrappers and stubs
- `server/src/services/storage`: Cloudinary storage adapter

## Installation

1. Install dependencies.

```bash
npm install
```

2. Create environment file.

```bash
cp .env.example .env
```

3. Fill in required variables in `.env`.

- `MONGODB_URI`
- `JWT_SECRET`
- `OPENAI_API_KEY` (optional for real script generation)
- Cloudinary keys (optional for real uploads)

## Running Locally

1. Start frontend.

```bash
npm run dev
```

2. Start backend in another terminal.

```bash
node server/src/server.js
```

Frontend runs on `http://localhost:5173`.
Backend API runs on `http://localhost:8080`.

## Backend API Summary

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/projects` (auth)
- `POST /api/projects` (auth)
- `PATCH /api/projects/:projectId` (auth)
- `GET /api/ai/jobs` (auth)
- `POST /api/ai/script` (auth)
- `POST /api/ai/scene` (auth)
- `POST /api/ai/character` (auth)
- `POST /api/ai/voice` (auth)
- `POST /api/ai/video` (auth)
- `POST /api/ai/compose` (auth)
- `POST /api/ai/music` (auth)
- `POST /api/ai/dub` (auth)
- `POST /api/ai/subtitle` (auth)
- `POST /api/uploads` (auth)

## AI Integration Notes

- OpenAI script generation is implemented in `server/src/services/ai/openaiService.js`.
- Stable Diffusion, TTS, video, music, dubbing, and subtitle services are adapter-ready stubs with clear output contracts.
- Replace mock URLs with your providers (Replicate, local inference APIs, ElevenLabs, etc.) without changing controller contracts.

## Deployment Guide

### Frontend to Vercel

1. Import the repository in Vercel.
2. Set build command: `npm run build`.
3. Set output directory: `dist`.
4. Add environment variable:
   - `VITE_API_BASE_URL=https://<your-render-api>/api`
5. Deploy.

### Backend to Render

1. Create a new Web Service from the same repository.
2. Set start command:

```bash
node server/src/server.js
```

3. Add environment variables from `.env.example`.
4. Set `CLIENT_URL` to your Vercel app URL.
5. Deploy.

### Database with MongoDB Atlas

1. Create a cluster and database user.
2. Whitelist Render egress IPs or use `0.0.0.0/0` during setup.
3. Copy connection string to `MONGODB_URI`.

### Media Storage

- Configure Cloudinary credentials to enable real uploads.
- Alternative: swap upload adapter to AWS S3 if preferred.

## Production Extensions

- Add Redis queues (BullMQ) for GPU job scheduling.
- Add WebSocket status streaming for real-time render updates.
- Add project collaboration and permission roles.
- Add payments (Stripe) for subscription plans.