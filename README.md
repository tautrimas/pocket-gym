# Pocket Gym

A gym training programme generator and tracker with AI-powered features.

## Features Implemented

### Core Functionality
- **Template Management**: Browse and select workout templates with exercise details
- **Active Session Tracking**: Track sets, reps, and weights during your workout
- **Set Completion**: Mark sets as completed with an easy checkbox interface
- **Editable Values**: Click on reps/weight values to adjust them using a mobile-friendly numpad
- **Rest Timer**: Automatic rest timer that starts after completing a set, with visual progress bar
- **Session History**: View all completed workouts with details
- **AI Chat Integration**: OpenAI-powered chat for workout modifications and program generation
- **Settings**: Configure weight units, rest timers, theme, and OpenAI API settings
- **Data Management**: Export/import all data as JSON for backup

### Progress Tracking
- Placeholder UI with planned features list (not yet implemented)

## Technology Stack

- **TypeScript**: For type-safe code
- **React 18**: Frontend framework
- **Webpack**: Build system with production optimization
- **Local Storage**: All data stored in browser (no backend required)
- **OpenAI API**: For AI-powered workout assistance

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Python 3 (for serving the built app)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Build the project:
```bash
npm run build
```

3. Serve the built app:
```bash
npm run serve
# or manually:
python3 -m http.server 8000 -d dist
```

4. Open your browser and navigate to:
```
http://localhost:8000
```

### Development

For development with auto-rebuild on file changes:
```bash
npm run dev
```

Then in another terminal, serve the dist folder:
```bash
python3 -m http.server 8000 -d dist
```

## How to Use

### First Time Setup

1. The app comes pre-loaded with 3 sample templates (Push Day, Pull Day, Leg Day)
2. Go to **Settings** tab and add your OpenAI API key to enable AI features
3. Configure your preferred weight unit and rest timer defaults

### Starting a Workout

1. Go to **Templates** tab
2. Click on a template to start a workout session
3. You'll be taken to the **Session** tab automatically

### During a Workout

1. For each set, click on the reps/weight values to adjust them using the numpad
2. Complete the set and check the checkbox on the right
3. A rest timer will automatically start and show as a progress bar
4. The rest timer countdown also appears in the header
5. Continue through all exercises
6. Click **End Session** when done

### Using AI Chat

1. Go to **AI Chat** tab
2. Ask the AI to:
   - Create new workout templates
   - Modify existing templates
   - Suggest exercise alternatives
   - Reorganize your workout
3. The AI understands your current session context when you're in an active workout

### Viewing History

1. Go to **History** tab
2. View all completed sessions with:
   - Date and time
   - Duration
   - Sets completed
   - Exercises performed

## Data Structure

All data is stored in browser localStorage:

- **Templates**: Workout templates with exercises and prescribed sets
- **Sessions**: Completed workout sessions
- **Settings**: User preferences
- **Exercises**: Exercise database
- **Active Session**: Current in-progress workout

### Exercise Format

Exercises use both display names and normalized names:
- Display: "Barbell Back Squat" (shown to users)
- Normalized: "barbell_back_squat" (used in AI communication and diffs)

## Project Structure

```
pocket-gym/
├── src/
│   ├── components/         # React components
│   │   ├── ActiveSession.tsx
│   │   ├── AIChat.tsx
│   │   ├── InputDialog.tsx
│   │   ├── Progress.tsx
│   │   ├── SessionHistory.tsx
│   │   ├── Settings.tsx
│   │   └── TemplateList.tsx
│   ├── services/          # Business logic
│   │   ├── openai.ts      # OpenAI API integration
│   │   ├── seedData.ts    # Sample data
│   │   └── storage.ts     # LocalStorage abstraction
│   ├── types/             # TypeScript definitions
│   │   └── index.ts
│   ├── utils/             # Utility functions
│   │   └── helpers.ts
│   ├── App.tsx           # Main app component
│   ├── index.tsx         # Entry point
│   ├── index.html        # HTML template
│   └── styles.css        # Global styles
├── dist/                 # Build output (generated)
├── docs/                 # Documentation
│   └── spec.md          # Full specification
├── package.json
├── tsconfig.json
├── webpack.config.js
└── README.md
```

## Building for Production

```bash
npm run build
```

This creates optimized files in the `dist/` directory:
- Minified JavaScript bundle with content hash
- Source maps for debugging
- Optimized HTML

You can serve the dist folder with any static file server.

## Notes

- All data is stored locally in the browser - clearing browser data will delete your workouts
- Use the Export Data feature in Settings to backup your data regularly
- The AI features require a valid OpenAI API key
- The rest timer uses browser audio for notifications (simple beep)
- Progress tracking features are placeholders and not yet implemented

## Future Enhancements (Not Yet Implemented)

- Exercise performance charts
- Weight progression tracking
- Personal record tracking
- Training frequency analysis
- Muscle group balance visualization
- Body metrics tracking
- Photo progress tracking
