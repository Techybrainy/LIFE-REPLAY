# Life Replay AI

Life Replay AI is a journaling and AI-driven simulation platform. It transforms your raw daily reflections into narratives, simulates alternate life paths, and provides deep emotional and productivity insights using Google's Gemini models.

## Features

- **Daily Log Entry**: Record your day with text and tags.
- **AI Storytelling**: Your day is rewritten as a unique story.
- **Life Simulations**: Explore 3 "What If" scenarios for every entry.
- **Intelligent Insights**: Get feedback on your mood and productivity.
- **Timeline History**: Revisit your past and filter by content or tags.
- **Secure Auth**: Powered by Google Cloud Identity.
- **Clean Aesthetic**: Minimal, typography-focused UI with smooth animations.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Motion (framer-motion).
- **Backend**: Node.js, Express.
- **Database & Auth**: Firebase (Firestore & Authentication).
- **AI**: Gemini 3 Flash via `@google/genai`.

## Installation & setup

1. **Clone the repository.**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Environment Setup**:
   Copy `.env.example` to `.env` and provide your `GEMINI_API_KEY`.
4. **Firebase Setup**:
   Ensure `firebase-applet-config.json` is present in the root (auto-generated in AI Studio).
5. **Run Locally**:
   ```bash
   npm run dev
   ```

## Project Structure

```
├── src/
│   ├── components/       # UI Components (EntryForm, EntryCard, etc.)
│   ├── contexts/         # React Contexts (Auth)
│   ├── services/         # Firebase and AI Logic
│   ├── App.tsx           # Main Application entry
│   └── main.tsx          # React entry point
├── server.ts             # Express Server with Vite middleware
├── firestore.rules       # Security rules
└── firebase-blueprint.json # Data structure definition
```

## Future Improvements

- Dark Mode support.
- PDF Export for your "Life Book".
- Interactive Weekly Mood Charts.
- Voice-to-Text journaling.

---
*Created with ❤️ by Life Replay AI Team.*
