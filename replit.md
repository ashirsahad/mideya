# Rad Consultancy - UAE Business Hub

## Overview
A React-based business consultancy dashboard for UAE entrepreneurs. Features AI-powered assistance via Google Gemini for business setup, visa, and compliance questions.

## Project Architecture
- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS (via CDN)
- **AI**: Google Gemini API (`@google/genai`)
- **Routing**: react-router-dom (HashRouter)

## Key Files
- `index.html` - Entry point
- `index.tsx` - React root
- `App.tsx` - Main app with routing
- `components/` - React components (Dashboard, Chat, Login, etc.)
- `services/geminiService.ts` - Gemini AI integration
- `constants.tsx` - Mock service data
- `types.ts` - TypeScript types

## Running the App
- Development: `npm run dev` (port 5000)
- Build: `npm run build`
- Preview: `npm run preview`

## Environment Variables
- `GEMINI_API_KEY` - Required for AI features (Google Gemini API key)

## Recent Changes
- 2025-12-26: Initial Replit setup
  - Configured Vite for port 5000 with allowedHosts: true
  - Added Vite entry script to index.html
  - Configured static deployment
