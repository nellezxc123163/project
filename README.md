# 🎯 Skill Roadmap Generator

A full-stack web application that helps users create personalized learning roadmaps based on their current skill levels and target specialty. Uses AI (Qwen via OpenRouter) and official roadmaps from roadmap.sh to generate detailed learning paths and verify user's self-assessed skills through testing.

## Features

- ✨ **Specialty Selection**: Choose from 40+ IT specialties including ML, AI, Web Dev, Mobile, etc.
- 📊 **Skill Self-Assessment**: Rate your skills on a 0-100 scale
- 🗺️ **AI-Powered Roadmap**: Get a personalized learning path based on your skill gaps
- 📚 **Official Roadmaps**: Integration with roadmap.sh for structured learning paths
- 🧪 **Skills Verification**: Take AI-generated tests to verify your self-assessment
- 🔄 **Change Specialty**: Switch specialties and generate new roadmaps anytime
- 📈 **Detailed Results**: See test results with explanations and updated recommendations

## Tech Stack

**Frontend:**
- React 18
- Vite
- React Router
- Axios
- Modern CSS with gradients and animations

**Backend:**
- Node.js
- Express
- OpenRouter API (Qwen models)
- Roadmap.sh integration (official roadmaps with ML support)

## Prerequisites

- Node.js (v16 or higher)
- npm
- OpenRouter API key (get free key at https://openrouter.ai)

## Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Configure your OpenRouter API key:

```bash
# Edit backend/.env
OPENROUTER_API_KEY=your_api_key_here
```

Start the backend server:

```bash
npm start
# or for development with auto-reload:
npm run dev
```

Backend runs on `http://localhost:3001`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Usage

1. **Enter Specialty**: Select or type your target specialty (e.g., "Frontend Developer")
2. **Add Skills**: List your current skills and rate them honestly (0-100)
3. **Generate Roadmap**: Click to get AI-powered learning path
4. **Take Tests**: Verify your knowledge with AI-generated questions
5. **View Results**: See detailed breakdown and recommendations
6. **Change Specialty**: Switch anytime to explore different paths

## API Endpoints

### Backend (http://localhost:3001)

- `POST /api/roadmap/generate` - Generate learning roadmap
  ```json
  {
    "specialty": "Frontend Developer",
    "skills": [{"name": "JavaScript", "level": 70}]
  }
  ```

- `GET /api/roadmap/specialties` - Get available specialties

- `POST /api/tests/generate` - Generate skill verification tests
  ```json
  {
    "specialty": "Frontend Developer",
    "skills": [{"name": "JavaScript", "level": 70}]
  }
  ```

- `POST /api/tests/validate` - Validate test answers
  ```json
  {
    "tests": [...],
    "answers": [0, 2, 1, 3]
  }
  ```

## Getting OpenRouter API Key

1. Go to https://openrouter.ai
2. Sign up for a free account
3. Navigate to Keys section
4. Create a new API key
5. Add it to `backend/.env`

The free tier includes Qwen models which are used by this application.

## Project Structure

```
project/
├── backend/
│   ├── services/
│   │   ├── openrouter.js      # OpenRouter AI integration
│   │   └── speedrunit.js      # Speedrunit.ru integration
│   ├── routes/
│   │   ├── roadmap.js         # Roadmap endpoints
│   │   └── tests.js           # Test endpoints
│   ├── server.js              # Express server
│   └── .env                   # Environment variables
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── HomePage.jsx       # Skill input page
    │   │   ├── RoadmapPage.jsx    # Roadmap display page
    │   │   ├── TestPage.jsx       # Test taking page
    │   │   └── ResultsPage.jsx    # Results display page
    │   ├── components/
    │   │   └── SkillInput.jsx     # Skill rating component
    │   ├── App.jsx                # Main app component
    │   └── App.css                # Global styles
    └── package.json
```

## How It Works

1. **Skill Assessment**: User rates their skills honestly
2. **Roadmap.sh Integration**: Fetches official roadmap for the specialty (including ML, AI, etc.)
3. **AI Roadmap Generation**: Qwen model analyzes gaps and creates personalized learning path
4. **Combined Results**: Merges official roadmap structure with AI-powered recommendations
5. **Test Generation**: AI creates one practical question per skill
6. **Skill Verification**: User takes tests to prove their knowledge
7. **Results Analysis**: System compares self-assessment vs actual performance

## Notes

- The application uses official roadmap.sh roadmaps as the primary source
- If roadmap.sh is unavailable, it falls back to AI-generated content
- All test questions are scenario-based and practical, not theoretical
- Users can switch specialties at any point in the flow
- The AI uses self-reported skill levels to customize question difficulty
- Includes 40+ specialties: ML Engineer, AI Engineer, Data Scientist, Deep Learning, NLP, Computer Vision, and more

## License

MIT

## Contributing

Feel free to submit issues and enhancement requests!
