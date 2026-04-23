# 📖 LIFE-REPLAY

> Transform your daily reflections into compelling narratives and explore alternate life paths with AI-powered insights.

LIFE-REPLAY is an innovative journaling and simulation platform that uses Google's Gemini AI to reimagine your daily experiences. Record your day, watch it transform into a beautifully written narrative, explore what-if scenarios, and gain deep emotional and productivity insights—all in a clean, minimal interface.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19.0-blue.svg)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%26%20Auth-orange.svg)](https://firebase.google.com)

---

## ✨ Features

### 📝 **Daily Log Entry**
- Effortlessly record your day with text and semantic tags
- Organize entries by category for easy retrieval

### 🎭 **AI Storytelling**
- Your raw journal entry is rewritten as a compelling third-person narrative
- Experience your day through a literary lens with the power of Gemini AI

### 🔮 **Life Simulations**
- Explore 3 "What If" scenarios for every entry
- Understand alternative outcomes and decisions
- Gain perspective on your choices and their potential consequences

### 💡 **Intelligent Insights**
- Receive AI-powered emotional analysis of your entries
- Get personalized productivity feedback and recommendations
- Track patterns over time to understand your well-being

### ⏰ **Timeline History**
- Revisit and explore your entire life journey
- Search entries by content or keywords
- Filter your history by tags for focused reflection

### 🔐 **Secure Authentication**
- Seamless Google Cloud Identity integration
- Your data is encrypted and securely stored in Firebase
- Only your entries, completely private

### 🎨 **Clean Aesthetic**
- Minimal, typography-focused user interface
- Smooth animations and intuitive interactions
- Distraction-free journaling experience

---

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI framework
- **Vite 6** - Lightning-fast build tool
- **Tailwind CSS 4** - Utility-first styling
- **Framer Motion 12** - Smooth animations
- **Lucide React** - Beautiful icons

### Backend
- **Node.js & Express** - Server and API handling
- **TypeScript** - Type-safe development
- **Vite SSR Middleware** - Server-side rendering integration

### Database & Authentication
- **Firebase Firestore** - NoSQL database for entries
- **Firebase Authentication** - Secure user authentication
- **Firebase Security Rules** - Data protection and access control

### AI & Language
- **Google Gemini 3 Flash** - AI-powered narrative generation
- **@google/genai SDK** - Gemini API integration

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- Google Firebase account
- Google Gemini API credentials

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Techybrainy/LIFE-REPLAY.git
   cd LIFE-REPLAY
   ```

2. **Navigate to the project directory**
   ```bash
   cd life-replay-ai
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your credentials:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   VITE_FIREBASE_API_KEY=your_firebase_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

5. **Firebase Configuration**
   - Ensure `firebase-applet-config.json` is present in the root directory
   - This file is auto-generated in Google AI Studio or Firebase Console
   - Never commit this file to version control (add to `.gitignore`)

6. **Run the Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

---

## 📁 Project Structure

```
LIFE-REPLAY/
├── life-replay-ai/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.tsx       # Main dashboard view
│   │   │   ├── EntryForm.tsx       # Form for creating new entries
│   │   │   ├── EntryCard.tsx       # Card component for displaying entries
│   │   │   ├── Login.tsx           # Authentication component
│   │   │   └── Navbar.tsx          # Navigation bar
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx     # React Context for auth state
│   │   ├── services/
│   │   │   ├── firebase.ts         # Firebase initialization & utils
│   │   │   └── gemini.ts           # Gemini AI integration
│   │   ├── App.tsx                 # Root React component
│   │   ├── main.tsx                # React entry point
│   │   └── index.css               # Global styles
│   ├── server.ts                   # Express server with Vite middleware
│   ├── vite.config.ts              # Vite configuration
│   ├── tsconfig.json               # TypeScript configuration
│   ├── package.json                # Project dependencies
│   ├── firestore.rules             # Firestore security rules
│   ├── firebase-blueprint.json     # Database structure reference
│   └── firebase-applet-config.json # Firebase app credentials (NOT in git)
├── README.md                       # This file
└── .gitignore                      # Git ignore rules
```

---

## 🎯 Usage Guide

### Creating a Journal Entry
1. Click the **+ New Entry** button on the dashboard
2. Write your daily reflection in the text field
3. Add relevant tags (e.g., "work", "personal", "health")
4. Click **Process & Save**
5. Watch as your entry is transformed into a narrative with AI-generated insights

### Viewing Your Journey
- **Browse Timeline**: Scroll through your entries in reverse chronological order
- **Search**: Use the search bar to find specific entries by content
- **Filter by Tags**: Click tags to view entries within specific categories
- **Read Narrative**: Click an entry to see the AI-generated story version
- **Explore Scenarios**: Review the "What If" scenarios and insights

### Understanding the AI Insights
- **Narrative**: Your story reimagined through a third-person lens
- **What If Scenarios**: Three alternate outcomes based on your entry's decisions
- **Emotional Insight**: Analysis of your emotional state and well-being
- **Productivity Insight**: Feedback on your productivity patterns

---

## 📊 Data Model

### Entry Schema
```javascript
{
  id: string,
  userId: string,
  content: string,
  tags: string[],
  narrative: string,
  scenarios: string[],
  emotionalInsight: string,
  productivityInsight: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Firestore Security Rules
- **Read**: Users can only access their own entries
- **Write**: Only authenticated users can create/modify their entries
- **Delete**: Future implementation for user data management
- See `firestore.rules` for complete security configuration

---

## 🔧 Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Clean build artifacts
npm clean

# Type checking
npm run lint

# Run with hot module replacement (HMR)
# Automatically enabled in dev mode
```

---

## 🚢 Deployment

### Building for Production
```bash
npm run build
```
This creates an optimized production build in the `dist/` directory.

### Deployment Options
1. **Vercel** (Recommended)
   - Connect your GitHub repository
   - Set environment variables in dashboard
   - Automatic deployments on push

2. **Firebase Hosting**
   - Install Firebase CLI: `npm install -g firebase-tools`
   - Initialize: `firebase init`
   - Deploy: `firebase deploy`

3. **Traditional VPS/Server**
   - Build: `npm run build`
   - Upload `dist/` and `server.ts` to your server
   - Run: `node server.ts`

---

## 🔒 Security Considerations

### Authentication
- All authentication handled via Firebase Authentication
- Google OAuth 2.0 for secure login
- Session tokens managed automatically

### Data Privacy
- All user data encrypted at rest in Firestore
- SSL/TLS encryption in transit
- Firestore security rules prevent unauthorized access
- User data is never shared with third parties

### API Keys
- **Never commit** API keys or credentials
- Use environment variables for all secrets
- Review Firebase security rules regularly
- Restrict Gemini API key to specific origins

---

## 🚀 Future Improvements

- **Dark Mode**: Switchable theme for eye comfort during night journaling
- **PDF Export**: Generate a "Life Book" PDF of your entries
- **Interactive Charts**: Weekly mood charts and productivity trends
- **Voice Input**: Dictation support for hands-free journaling
- **Mobile App**: React Native version for iOS/Android
- **Social Sharing**: Optional shareable narrative cards
- **Advanced Analytics**: Machine learning-based pattern recognition
- **Collaborative Features**: Family or group journaling support

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request with a clear description

### Development Guidelines
- Follow existing code style and naming conventions
- Write meaningful commit messages
- Test your changes before submitting
- Update documentation as needed

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📧 Support & Feedback

Have questions or suggestions? We'd love to hear from you!
- **Open an Issue**: Report bugs or request features on GitHub
- **Email**: [Add contact email if available]
- **Discussions**: Join our community discussions

---

## 🙏 Acknowledgments

- **Google Gemini AI** for powerful language generation capabilities
- **Firebase** for secure backend infrastructure
- **React & Vite** for excellent developer experience
- **Tailwind CSS** for beautiful styling utilities
- Our community for feedback and suggestions

---

**Created with ❤️ by the LIFE-REPLAY Team**

*Last Updated: April 2026*
